FROM python:3.14

ARG VERSION

ARG API_HOST
ENV API_HOST=${API_HOST}

ARG API_PORT
ENV API_PORT=${API_PORT}

ARG DATA_DIR="/var/cesium-api/"
ENV DATA_DIR=${DATA_DIR}

ARG API_PREFIX="/"
ENV API_PREFIX=${API_PREFIX}

ARG WHL_NAME
ENV WHL_NAME=cesium_api-${VERSION}-py3-none-any.whl

COPY --from=dist ${WHL_NAME} /
RUN pip install -U /${WHL_NAME}
RUN rm /${WHL_NAME}

EXPOSE ${API_PORT}

ENTRYPOINT cesium-api --host ${API_HOST} --port ${API_PORT} --data-dir ${DATA_DIR} --prefix ${API_PREFIX}
