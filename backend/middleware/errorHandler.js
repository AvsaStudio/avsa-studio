export function errorHandler(err,_req,res,_next){console.error(err);res.status(err.status||500).json({error:process.env.NODE_ENV==='production'?'Something went wrong':err.message})}
