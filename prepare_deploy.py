# -*- coding: utf-8 -*-
"""
B站爆款预测 · 部署打包脚本
============================
把部署到 Cloudflare Pages 所需的文件整理到 dist/ 文件夹，
你只需把这个 dist/ 文件夹拖拽上传到 Cloudflare Pages 即可。

用法（本机已装 Python）：
    python prepare_deploy.py

会生成 dist/，内含：
    index.html  style.css  app.js  README.md  _worker.js
"""

import pathlib
import shutil

ROOT = pathlib.Path(__file__).resolve().parent
DIST = ROOT / "dist"

# 要复制的单文件（相对项目根目录）
FILES = [
    "index.html",
    "style.css",
    "app.js",
    "README.md",
    "_worker.js",  # Cloudflare Pages Advanced Mode 同源代理（拖拽/Wrangler 都支持）
]


def main():
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir()

    ok = True
    for name in FILES:
        src = ROOT / name
        if src.is_file():
            shutil.copy2(src, DIST / name)
            print(f"  [OK] 复制 {name}")
        else:
            print(f"  [MISS] 缺少 {name}")
            ok = False

    print()
    if not ok:
        print("注意：有文件缺失，请先补齐后再上传。")
    else:
        print("打包完成！")
    print(f"请把整个文件夹拖拽上传到 Cloudflare Pages：")
    print(f"  {DIST}")
    print()
    print("详细步骤见 DEPLOY.md。")


if __name__ == "__main__":
    main()
