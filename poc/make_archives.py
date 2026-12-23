#!/usr/bin/env python3
"""Build the lab archives. Every escaping entry stays inside ./lab/out."""
import io, tarfile

def build(path, entries, gz=False):
    with tarfile.open(path, "w:gz" if gz else "w") as tar:
        for name, data, mode in entries:
            info = tarfile.TarInfo(name)
            info.size, info.mode = len(data), mode
            tar.addfile(info, io.BytesIO(data))

build("lab/slip.tar", [("ok.txt", b"expected file\n", 0o644),
                       ("../../ESCAPED.txt", b"written outside dst\n", 0o644)])
build("lab/overwrite.tar", [("../../app/config.js", b"module.exports = { admin: true };\n", 0o644)])
build("lab/mode.tgz", [("../../run.sh", b"#!/bin/sh\necho planted\n", 0o755)], gz=True)
build("lab/crash.tar", [("../../no-such-dir/x", b"x", 0o644)])
