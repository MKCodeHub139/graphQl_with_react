import {ApolloServer} from  '@apollo/server'
import {startStandaloneServer} from '@apollo/server/standalone'

const users =[
    {id:1,name:'kaif',age:19,isMarried:false},
    {id:2,name:'Arman',age:21,isMarried:true},
    {id:3,name:'Yasir',age:20,isMarried:false},
]
const resolvers={
    Query:{
        getUsers:()=>{
            return users
        },
        getUserById:(parent,args)=>{
            const id = args.id
            return users.find((user)=>user.id ==id)
        }
    },
    Mutation:{
        createUser:(parent,args)=>{
            const {name ,age ,isMarried} =args;
            const newUser ={
                id:(users.length+1).toString(),
                name,
                age,
                isMarried
            };
            users.push(newUser)
        }
    }
}
const typeDefs=`
    type User{
    id:ID!
    name:String
    age:Int
    isMarried:Boolean
    }

    type Query{
    getUsers:[User]
    getUserById(id:ID!):User
    }
    type Mutation{
    createUser(name:String,age:Int,isMarried:Boolean):User
    }
    `
const server =new ApolloServer({
    typeDefs:typeDefs,
    resolvers:resolvers
})

const {url}=await startStandaloneServer(server,{listen:{port:8000}})
console.log(`server started at ${url}`)
