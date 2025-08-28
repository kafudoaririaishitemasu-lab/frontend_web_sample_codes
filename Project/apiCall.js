const apiUrl = 'https://randomuser.me/api/';

fetch(apiUrl)
  .then(response => response.json())
  .then(data => {
    // handle the response data
    console.log(data);
  })
  .catch(error => {
    // handle any errors
    console.error(error);
  });