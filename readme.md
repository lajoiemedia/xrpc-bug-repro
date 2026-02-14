# Problem with XRPC-server procedures

- Do `npm start` to start the local server at port 3000
- Send a curl command: `curl -X POST http://localhost:3000/xrpc/io.example.ping   -H "Content-Type: application/json" -d '{ "message": "yo" }'`
- You'll get an InternalServerError
- You can change it to `Content-Type: json` and the procedure will go through. But now it'll complain that the required "message" parameter is missing. If you change the schema so that message is no longer required, it'll work.