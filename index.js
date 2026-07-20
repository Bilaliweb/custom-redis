// Building TCP server
const net = require('net')
const Parser = require('redis-parser')

// Hash set for storing the data
const store = {}

const tcpServer = net.createServer((connection) => {
    console.log('Client connected successfully...');

    // Receive data from client
    connection.on('data', (data) => {
        // Data is actually a buffer
        console.log('Check data from client: ', data.toString());

        // Parser instance to handle the response for client as per condition/command
        const parser = new Parser({
            returnReply: (reply) => {
                console.log('Here is the reply...', reply);

                // Check the command received
                const command = reply[0]
                const key = reply[1]
                const value = reply[2]

                switch (command) {
                    case 'set':
                        store[key] = value;
                        connection.write('+Ho Gaya g\r\n');
                        break;
                    
                    case 'get':
                        const getValue = store[key]
                        console.log('Value from switch case: ', getValue);
                        if(!getValue) connection.write('$-1\r\n')
                        else connection.write(`$${getValue.length}\r\n${getValue}\r\n`)
                }
            },
            returnError: (err) => {
                console.log('Here is the error...', err);
            }
        })
        // To execute the buffer and data is actually a buffer
        parser.execute(data)

        // Make server respond to the request. Right now just sending same response on any request
        // connection.write('+Ho Gaya g\r\n')
    })
})

// PORT should be default Redis port 6379 but can utilise any other if busy
tcpServer.listen(8000, () => {
    console.log('TCP server running on: http://localhost:8000');
    
})