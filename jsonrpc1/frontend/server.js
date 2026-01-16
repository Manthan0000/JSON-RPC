const endpoint = 'http://localhost:3000/jsonrpc';

        document.getElementById("userForm").addEventListener("submit", async (e) => {
            e.preventDefault();
            const username = document.getElementById("username").value;
            const email = document.getElementById("email").value;
            const password = document.getElementById("password").value; 

            const payload = {
                jsonrpc : "2.0",
                method : "addUser",
                params : {username, email , password},
                id: 1
            };

            await fetch(endpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });
            document.getElementById("userForm").reset();
            fetchUsers();
        });

        async function fetchUsers() {
            const response = await fetch(endpoint, {
                method : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    jsonrpc: "2.0",
                    method: "getUsers",
                    params: {},
                    id: 2
                })
            });

            const result = await response.json();
            const userList = document.getElementById("userList");
            userList.innerHTML = "";
            if (result.result && Array.isArray(result.result)) {
                result.result.forEach(user => {
                    const li = document.createElement("li");
                    li.textContent = `username:${user.username}\n email:${user.email}`;
                    const delBtn = document.createElement("button");
                    delBtn.textContent = "Delete";
                    delBtn.onclick = () => deleteUser(user.username);
                    li.appendChild(delBtn);
                    userList.appendChild(li);
                    // const updateBtn = document.createElement("button");
                    // updateBtn.textContent = "Update";
                    // updateBtn.onclick = () => updateUser(user.username);
                    // li.appendChild(updateBtn);
                });
            } else {
                userList.innerHTML = "<li>No users found or server error.</li>";
            }   
        }

        async function deleteUser(username){
            await fetch(endpoint, {
                method: "POST",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify({
                    json: "2.0",
                    method: "deleteUser",
                    params: { username },
                    id : 3
                })
            });
            fetchUsers();
        }

        // async function updateUser(username){
        //     await fetch(endpoint, {
        //         method: "POST",
        //         headers: {
        //             "Content-Type": "application/json"
        //         },
        //         body: JSON.stringify({
        //             jsonrpc: "2.0",
        //             method: "updateUser",
        //             params: { username },
        //             id: 4
        //         })
        //     });
        //     fetchUsers();
        // }
