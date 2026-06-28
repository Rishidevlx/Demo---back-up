const { ApolloServer } = require('@apollo/server');
const {startStandaloneServer} = require('@apollo/server/standalone');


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

const typeDefs = `#graphql

    type Students {
    
    id:ID
    name : String
    course : String

    }

    type Query {
    
    students : [Students]

    }` ;

const resolvers = {
    Query: {
        students : ()=>{
            return students;
        }
    }
};

const server = new ApolloServer({
    typeDefs,
    resolvers
});

async function startServer(){
    const {url} = await startStandaloneServer( server, 
        
        {
            listen : 
            {
                port:5000
            }
        }
    )
    console.log(`Server Running at ${url}`);
}

startServer();