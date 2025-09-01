import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { gql } from "@apollo/client";
import { useQuery,useMutation } from "@apollo/client/react";
import './App.css'

const Get_User =gql`
    query GetUsers {
    getUsers {
      age
      id
      isMarried
      name
    }
  }
`;
const Get_User_By_Id =gql`
    query GetUserById($id:ID!) {
    getUserById(id:$id) {
      age
      id
      isMarried
      name
    }
  }
`;
const Create_User =gql`
    mutation CreateUser($name:String,$age:Int,$isMarried:Boolean) {
    createUser(name:$name,age:$age,isMarried:$isMarried) {
      name
      age
      isMarried
    }
  }
`;
function App() {
const [newUser,setNewUser] =useState({})
const { loading:getUsersLoading, error:getUsersError, data:getUsersData } = useQuery(Get_User);
  const { loading:getUsersByIdLoading, error:getUsersByIdError, data:getUserByIdData } = useQuery(Get_User_By_Id,{
    variables:{id:"2"}
  });
  
  const [createUser] =useMutation(Create_User)
  const handleCreateUser =async()=>{
    createUser ({variables:{name:newUser.name,age:Number(newUser.age),isMarried:false}})
  }
  if(getUsersLoading) return <p>Data Loading...</p>
  if(getUsersError) return <p>Error : {getUsersError.message}</p>
  return (
    <>
    <div>
      <input type="text" name="" id="" placeholder='name' onChange={(e)=>setNewUser((prev)=>({...prev,name:e.target.value}))}/>
      <input type="number" name="" id="" placeholder='age' onChange={(e)=>setNewUser((prev)=>({...prev,age:e.target.value}))}/>
      <button onClick={handleCreateUser}>Create user</button>
    </div>
    <h1>Users</h1>
    <div>
      {getUsersByIdLoading ? (<p>Loading user ...</p> ):(
        <>
        <h1>chosen user :</h1>
        <p>{getUserByIdData?.getUserById?.name}</p>
        <p>{getUserByIdData?.getUserById?.age}</p>
        </>
      )}
    </div>

    <div>{getUsersData.getUsers.map((user)=>{
      return(
        <div>
          <p>{user.name}</p>
          <p>{user.age}</p>
          <p>Is this user is married : {user.isMarried ? "Yes":"No"}</p>
        </div>
      )
    })}</div>
    </>
  )
}

export default App
