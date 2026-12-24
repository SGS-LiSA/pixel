echo 'deb http://archive.ubuntu.com/ubuntu jammy main universe' > /etc/apt/sources.list
apt-get update -q && DEBIAN_FRONTEND=noninteractive apt-get install -y -q --allow-downgrades --no-install-recommends webkit2gtk-driver xvfb xauth python3 fonts-dejavu-core procps && dpkg -l | grep webkit2gtk && echo FATTO
