const users = [

  {
    id:1,
    name:"Lakshana",
    age:20
  },

  {
    id:2,
    name:"Rahul",
    age:22
  },

  {
    id:3,
    name:"Priya",
    age:21
  }

]

const userList =
  document.getElementById("userList")

users.map(function(user){

  userList.innerHTML += `

    <div class="card">

      <h2>${user.name}</h2>

      <p>Age: ${user.age}</p>

    </div>

  `

})