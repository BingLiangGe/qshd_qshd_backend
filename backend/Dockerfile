FROM daocloud.io/gizwits2015/docker-nginx-nodejs:1.0.0
MAINTAINER Yan Liu <yliu@gizwits.com>

RUN mkdir -p /usr/src/backend
WORKDIR /usr/src/backend
ADD . /usr/src/backend/

RUN npm config set registry http://nexus.daocloud.io/repository/daocloud-npm \
    && npm install \
    && npm run build \
    && cp nginx/lease.conf /etc/nginx/conf.d/default.conf \
    && mkdir -p /data/lease/logs/

EXPOSE 80

ENTRYPOINT ["nginx", "-g","daemon off;"]
