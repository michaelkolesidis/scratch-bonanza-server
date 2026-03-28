import app from './app';

// Specify the port number
const port = 4000;

// Start the server and listen on the specified port
app.listen(port, () => {
  console.log('*** Scratch Bonanza ***');
  console.log('Server running on port 4000');
});
