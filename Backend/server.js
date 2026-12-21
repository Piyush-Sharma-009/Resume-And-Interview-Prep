require("dotenv").config()

const dns = require('dns');
if (process.env.NODE_ENV !== "production") {
    dns.setServers(['8.8.8.8', '8.8.4.4']);
}

const app = require("./src/app")
const connectToDB = require("./src/config/database")

async function startServer() {
    await connectToDB()

    const PORT = process.env.PORT || 3000
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`)
    })
}

startServer().catch((error) => {
    console.error("Failed to start server:", error.message)
    process.exit(1)
})