import mongoose from 'mongoose';

const poleSchema=new mongoose.Schema(
    {
        name:{
            type:String,
            required:true,
            unique:true,
            trim:true
        },
        transformerId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Transformer",
            required:true,
            index:true,
        },
        parentPoleId:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Pole",
            default:null,
        },
        location:{
            latitude:{
                type:Number,
                required:true,
            },
            longitude:{
                type:Number,
                required:true,
            }
        },
        hasDevice:{
            type:Boolean,
            default:true,
        },
        lastTelemetryAt:{
            type:Date,
            default:null,
        },
        isRootPole:{
            type:Boolean,
            default:false,
        }

    },
    {timestamps:true}
)
const Pole=mongoose.model("Pole",poleSchema);
export default Pole;