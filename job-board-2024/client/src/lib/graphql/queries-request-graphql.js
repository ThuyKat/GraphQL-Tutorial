import {GraphQLClient, gql} from 'graphql-request'

const client = new GraphQLClient('http://localhost:9000/graphql')
// this part is just copy of the query from the graphql endpoint above
export async function getJobs(){
    const query = gql`
        query {
            jobs {
                id
                date
                title
                company {
                    id
                    name
                }
            
            }
        }
    `;
    const data = await client.request(query)

    return data.jobs
}