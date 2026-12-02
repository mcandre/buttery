FROM library/golang:1.27 AS build
COPY . /src
WORKDIR /src
RUN go install ./...

FROM scratch
COPY --from=build /go/bin/buttery /
ENTRYPOINT ["/buttery"]
