#!/bin/sh
set -eu
sudo rm /usr/local/share/man/man1/buttery.1
sudo rm /usr/local/bin/buttery
sudo pkgutil --forget com.github.mcandre.buttery
