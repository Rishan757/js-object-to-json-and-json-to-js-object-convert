

 //convert object to json
 const data = {
    Name : "Rishan",
    Age  : 21
 };
 
 console.log(JSON.stringify(data)); // convert object to jason 

 

 // convert json to js object
 const jsonString = '{"Name":"Rishan","Age": 21}';
 console.log(JSON.parse(jsonString));
