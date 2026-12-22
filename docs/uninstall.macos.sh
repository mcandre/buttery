#!/bin/sh
set -eu
sudo rm /usr/local/bin/buttery
sudo pkgutil --forget com.github.mcandre.buttery
