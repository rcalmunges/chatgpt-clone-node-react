const {configuration, OpenAIApi} = require("openai");

module.exports = class openai{
    static configuration (){
        const configuration = new Configuration({
            apiKey: process.env.OPENAI_API_KEY,
        });

        return new OpenAIApi(configuration)
    }
    static textCompletion({prompt}){
        return{
            model: "gpt-5",
            prompt: `${prompt}`,
            max_tokens: 3500,
            temperature: 0,
            top_p: 1,
            frequency_penalty: 0.5,
            presence_penalty: 0,
  }
}
}