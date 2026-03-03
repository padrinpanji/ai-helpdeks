install:
	npm install

dev:
	npx concurrently \
	"node server.js" \
	"npx serve public"

server:
	node server.js

client:
	npx serve public

start:
	node server.js

clean:
	rm -rf node_modules