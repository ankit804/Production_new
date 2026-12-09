import "dotenv/config"  

const NODE_ENVS = ["development", "production", "test"] as const

type NodeEnv = (typeof NODE_ENVS)[number]

const readPort=(): number =>{
    const port = Number(process.env.PORT ?? 5000);
    if(!Number.isInteger(port) || port <=0){
        throw new Error("PORT Wrong")
    }
    return port
}

const readNodeEnv=():NodeEnv=>{
    const value = process.env.NODE_ENV ?? "development";
    if(!NODE_ENVS.includes(value as NodeEnv)){
        throw new Error(`NODE_ENV wrong : ${NODE_ENVS.join("/")}`)
    }
    return value as NodeEnv
}

const readRequired=(name:string):string=>{
    const value = process.env[name]
    if(!value){
        throw new Error(`${name} emplty or not found`)
    }
    return value
}



export const env ={
    PORT:readPort(),
    NODE_ENVS:readNodeEnv(),
    DATABASE_URL:readRequired("DATABASE_URL")
}



// ?? Nullish coalescing   ""  ?? "this used "
// || OR   5 ?? 6

