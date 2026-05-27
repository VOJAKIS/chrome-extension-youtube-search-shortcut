#!/bin/sh

output_filename="${PWD##*/}"
zip "${output_filename}" images/icon/icon-*.png content.js manifest.json
