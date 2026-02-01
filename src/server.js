import express from 'express'
import {env} from './config/env.js'
import { db } from './Database/databse.js'
import { favoritesTable } from './Database/schema.js'
import { eq } from 'drizzle-orm'
import job from './config/cron.js'
const app=express()
const PORT=env.PORT ||3000
if(env.NODE_ENV=="production") job.start()
app.use(express.json())
app.get('/', (req, res) => {
    res.status(200).json({
        status: "success",
        message: "API working"
    });
    // res.cookie.apply.arguments
});
app.post('/api/favorites',async(req,resp) => {
  try{
   const{user_id,recipe_id,title,image,cook_time,servings}=req.body;
  if(!user_id||!recipe_id||!title){
    return resp.status(400).json({error:"Missing required fields"})
  }
  const newFavoriteTable= await db.insert(favoritesTable).values({
    user_id,
    recipe_id,
    title,
    image,
    cook_time,
    servings
  }).returning();
  resp.status(201).json(newFavoriteTable[0])
  }
  catch(e){
  console.log("Error adding favorite",e)
  resp.status(500).json({e:"Something went wrong"})
  }
})
app.get('/api/favorites/:user_id',async (req,res)=>{
    try{
       const {user_id}=req.params;
       const userfavorites=await db.select().from(favoritesTable).where(eq(favoritesTable.user_id,user_id))
       res.status(200).json(userfavorites)
    }
    catch(error){
          console.log("")
          res.status(500).json({error:"Something went wrong"})
    }
})
app.delete("/api/favorites/:user_id/:recipe_id",async(req,res)=>{
    try{
     const {user_id,recipe_id}=req.params
     await db.delete(favoritesTable).where(
    and(eq(favoritesTable.user_id,user_id),eq(favoritesTable.recipe_id,parseInt(recipe_id)))
     )
     res.status(200).json({message:"Favorite removed successfully"})
    }
    catch(error){
   console.log("Error to remove the favorites")
   res.status(500).json({error:"Something went wrong"})
    }
})
app.listen(PORT ,()=>{
    console.log("app is running in http://localhost:"+PORT)
})