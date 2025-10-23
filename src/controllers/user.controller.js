import { asyncHandler } from "../utils/asyncHandler.js";


const registered=asyncHandler(async(req, res) => {
  res.status(200).json({
    message:"Ok Thanks for registering"
  })
})

export {registered}