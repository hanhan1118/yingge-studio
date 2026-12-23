# Publishing an offline release · 发布离线包

1. Check the source revision on a clean branch. Wait for the [browser and unit checks](https://github.com/hanhan1118/yingge-studio/actions/workflows/ci.yml). Tag the tested commit as `vMAJOR.MINOR.PATCH`, push the tag and create a GitHub **draft** release with that tag.
2. From a clean checkout of that tag, run `npm ci`, `npm run check`, `npm run build`, `npm run test:e2e` and `python3 scripts/package.py`. Follow the [browser setup notes](../docs/engineering.md) first. Extract the ZIP and try the synthetic demo using the included launcher.
3. Run `python3 scripts/verify_release.py artifacts/yingge-studio-offline.zip --print-only` in the current maintainer checkout, pointing to the tested archive. Update [release.json](release.json) with its content fingerprint, tag and full commit ID. Merge the manifest change to main.
4. [Package offline release](workflows/release.yml) builds the tagged commit with read-only access. It compares the sorted file paths and file contents, independent of ZIP timestamps. A separate job attaches the verified archive and checksum to the draft. It never publishes a release or overwrites an existing asset.
5. Download both attachments from the draft. Run `sha256sum -c yingge-studio-offline.zip.sha256` in the download directory and verify the ZIP with `scripts/verify_release.py`. Publish the draft only after checking the files. Check the public download link, then update both README files and the release notes.

发布时先在干净目录验证标签版本，创建对应的草稿，再更新清单。自动流程只核对并上传附件。发布者须重新下载并检查 SHA-256 和包内内容，确认后再公开发布。公开后请核验下载链接并同步更新中英文说明。
