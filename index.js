import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

const server = new McpServer({
    name : "weather data fetcher",
    version : '1.0.0',
});

async function getWeatherDataByCityName(city ='') {
    if(city.toLowerCase() === "sargodha") return {
        temp : "35C", forecast : "Chances of high rain!"
    }
    if(city.toLowerCase() === "islamabad") return {
        temp : "3", forecast : "Chances of snow fall!"
    }
    return { temp : "null", error : "unable to get weather data!"}
}

server.registerTool('getWeatherDataByCityName', {
    description: 'Get weather data for a city by name',
    inputSchema: { city: z.string() },
}, async ({ city }) => {
    return {
        content: [
            { type: 'text', text: JSON.stringify(await getWeatherDataByCityName(city)) }
        ]
    }
})

async function init() {
    const transport = new StdioServerTransport();
    server.connect(transport);
}

init();