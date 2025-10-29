import {ApolloServer} from "@apollo/server"
import {startStandaloneServer} from "@apollo/server/standalone"


const typeDefs = `#graphql
    schema{
        query:Query
    }
    type Query{
        greeting: String
    
    }

`; // interface, this is schema first for  schema-definition-language first (SDL)
// opposite is code-first like GraphQL Nexus

const resolvers = {
    Query:{
        greeting: () => "Hello world!",
    }
} //what to return to client

const server = new ApolloServer({typeDefs:typeDefs, resolvers:resolvers})
const info = await startStandaloneServer(server,{listen: {port:9000}}) //return a promise
console.log(`server running at ${info.url}`)