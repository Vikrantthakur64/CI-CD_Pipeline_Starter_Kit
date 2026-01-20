install:
	npm install

test:
	npm test

build:
	docker build -t my-app .

run:
	docker run -p 3000:3000 my-app
