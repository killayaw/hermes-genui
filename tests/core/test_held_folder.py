"""Reading a folder's files on a system that can't hold a folder open, Windows (core/held_folder.py)."""

import importlib
import os
from pathlib import PureWindowsPath
from types import SimpleNamespace

import pytest
from conftest import load_plugin_package

load_plugin_package()
held = importlib.import_module("hermes_genui.core.held_folder")
page = importlib.import_module("hermes_genui.core.phone_page")

pytestmark = pytest.mark.usefixtures("folder_reads")
JUNCTION, ONEDRIVE = 0xA0000003, 0x9000001A


def marked(info, tag):
    """An lstat result with the mark Windows puts on a file, such as a junction's."""
    return SimpleNamespace(st_reparse_tag=tag, **{k: getattr(info, k) for k in dir(info) if k.startswith("st_")})


def read(folder, name):
    handle = held.open_folder(folder)
    try:
        with os.fdopen(held.open_in(handle, name), "rb") as stream:
            return stream.read()
    finally:
        held.close_folder(handle)


def test_bytes_come_back_exactly(tmp_path):
    data = b"one\r\ntwo\x1athree\n"
    (tmp_path / "a.bin").write_bytes(data)
    assert read(tmp_path, "a.bin") == data


def test_windows_is_asked_for_bytes_and_not_text(tmp_path, monkeypatch, folder_reads):
    if folder_reads != "by path":
        pytest.skip("only Windows has text files")
    (tmp_path / "a.bin").write_bytes(b"x")
    asked, plain = [], os.open
    monkeypatch.setattr(os, "O_BINARY", 0x8000, raising=False)
    monkeypatch.setattr(os, "O_NOINHERIT", 0x80, raising=False)

    def opened(path, flags):
        asked.append(flags)
        return plain(path, os.O_RDONLY)

    monkeypatch.setattr(os, "open", opened)
    assert read(tmp_path, "a.bin") == b"x" and asked[0] & 0x8000 and asked[0] & 0x80


@pytest.mark.parametrize("tag,refused", [(JUNCTION, True), (ONEDRIVE, False), (0, False)])
def test_a_junction_is_a_link_and_a_onedrive_folder_is_not(tmp_path, monkeypatch, folder_reads, tag, refused):
    if folder_reads != "by path":
        pytest.skip("only Windows has junctions")
    plain = os.lstat
    monkeypatch.setattr(os, "lstat", lambda path: marked(plain(path), tag))
    if refused:
        with pytest.raises(OSError):
            held.open_folder(tmp_path)
    else:
        held.close_folder(held.open_folder(tmp_path))


@pytest.mark.parametrize("path,line", [
    (r"C:\Users\me\.hermes\genui-boards\7f3a09bc.html", "C:/Users/me/.hermes/genui-boards/7f3a09bc.html"),
    (r"\\server\share\genui-boards\7f3a09bc.html", r"\\server\share\genui-boards\7f3a09bc.html"),
])
def test_the_line_for_a_windows_page_is_one_the_app_can_read(monkeypatch, path, line):
    monkeypatch.setattr(page, "write_page", lambda block_id, cwd: PureWindowsPath(path))
    assert page.preview_line("7f3a09bc", lambda: "C:/") == f'::preview{{file="{line}"}}'
