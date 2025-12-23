import { read, write } from "./readJson.js"


export const userC = async (req, res)=>{
    const array = await read()
    return res.json(array)
}

export const getByID = async (req, res) => {

try {
        const array = await read()
        const found = array.find(user=> user.id === Number(req.params.id))
        if (found) {
            return res.json(found)
        }
        return res.status(404).json({id:"no user"})
} catch (err) {
    console.error(err)
}
}

export const createUser = async (req, res) => {
    const users = await read()
    const path = "./users.json"
     
    const newData = {id: users.length + 1,
                    name: req.body.name
    }
    users.push(newData)
    await write(path, users);
    res.json(newData)
}

// console.log(Math.max(...[1, 4, 2]));