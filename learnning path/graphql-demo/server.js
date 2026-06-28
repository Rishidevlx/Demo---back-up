const express = require('express')

const {buildSchema} = require('graphql');

const app = express();
const {graphqlHTTP} = require('express-graphql');


const students = [
    {
        id:1,
        name:"Rishi",
        course:"MERN Stack"
    },
    {
        id:2,
        name: "Muthu Rasu",
        course:"Full Stack"
    },
    {
        id:3,
        name:"Gopal",
        course:"Php Developer"
    }
]

const root = {
    students : ()=>{
        return students;
    }
};


const schema = buildSchema(`
    
    type Student {
    id:ID
    name : String
    course : String

    }

    type Query {
    students : [Student]

    }


    `);

app.use('/graphql', graphqlHTTP({
    
    schema: schema,
    rootValue: root,
    graphiql:true
    
}))

app.listen(5000, ()=>{
    console.log("Server running Successfully ")
});