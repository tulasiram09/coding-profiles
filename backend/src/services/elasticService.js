const client = require('../config/elasticClient');

const searchQuestions = async(query) =>{
    const result = await client.search({
        query: {
            multi_match:{
                query: query,
                fields : ['title', 'description', 'topics']
            }
        }
    });

    return result.hits.hits;
}

module.exports = {searchQuestions};