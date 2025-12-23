import fs from "fs/promises"

export async function read() {
    try {
        const reader = await fs.readFile("./users.json", 'utf-8') 
        const data = JSON.parse(reader)
        return data
    } catch (err) {
        console.error(err);
        return []
    }
}

export async function write(path, data) {
    try {
        await fs.writeFile(path, JSON.stringify(data))
    } catch (err) {
        console.error(err);
    }
}