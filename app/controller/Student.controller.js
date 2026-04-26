
const stusent = require('../models/student')
const httpStatusCode = require('../utlis/httpStatusCode')
const fs=require('fs')
const path = require("path");

class StudentController {
    async createStudent (req,res){
        // console.log(req.file);
        try {
            const {name, description,price, color,size} = req.body
            if(!name || !description || !price|| !color|| !size){
              return  res.status(httpStatusCode.BAD_REQUEST).json({
                success : false,
                message: "All feild is require"
              })
            }
            const stude = await stusent({
                name,
                description,
                price,
                color,
                size,
            })
         
             if(req.file){
                stude.image=req.file.path
            }
            const result = await stude.save()
            if(result){
                return res.status(httpStatusCode.CREATED).json({
                    success: true,
                    message: "data created successfully",
                    data: result
                })
            }
            
        } catch (error) {
            return res.status(httpStatusCode.SERVER_ERROR).json({
                success : false,
                message: error.message
            })
        }
    }

    async getStudent(req,res){
        try {
       
            const data = await stusent.find({isDeleted:false})
           
            return res.status(200).json({
                    success: true,
                    message: "data get successfully",
                    total: data.length,
                    data: data
                })
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message
            })
        }
    }

    async getStudentById (req,res){
        try {
            
            const id = req.params.id
            const data=await stusent.findById(id)
             return res.status(200).json({
                    success:true,
                    message:"product get successfully",
                    data:data
                })
        } catch (error) {
            return res.status(500).json({
                success : false,
                message: "data is not found"
                
            })
        }
    }

    async updateStudentById(req,res){
       try {
    const id = req.params.id;

    const studentData = await stusent.findById(id);
    if (!studentData) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    const updateData = {};

   
    const fields = ["name", "description", "price", "color", "size"];

    fields.forEach(field => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });


    if (req.file) {

      
      if (studentData.image) {
        const oldPath = studentData.image.replace(/\\/g, "/");
        const fullPath = path.join(process.cwd(), oldPath);

        if (fs.existsSync(fullPath)) {
          fs.unlinkSync(fullPath);
        }
      }

      updateData.image = req.file.path;
    }

    const updatedStudent = await stusent.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: updatedStudent
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
    }



async deleteProduct(req, res) {
    try {
        const id = req.params.id;

        const product = await stusent.findById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        
        if (product.isDeleted) {
            return res.status(400).json({
                success: false,
                message: "Product already deleted"
            });
        }

       
        product.isDeleted = true;
        product.deletedAt = new Date();

        await product.save();

        return res.status(200).json({
            success: true,
            message: "Product soft deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

async restoreProduct(req, res) {
    try {
        const id = req.params.id;

        const product = await stusent.findById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        
        if (!product.isDeleted) {
            return res.status(400).json({
                success: false,
                message: "Product is already active"
            });
        }

       
        product.isDeleted = false;
        product.deletedAt = null;

        await product.save();

        return res.status(200).json({
            success: true,
            message: "Product restored successfully",
            data: product
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
    async deleteStudentBy(req,res){

     try {
        const id = req.params.id;
        const student = await stusent.findById(id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found"
            });
        }

        if (student.image) {
            const normalizedPath = student.image.replace(/\\/g, "/");

            const filePath = path.join(process.cwd(), normalizedPath);

            console.log("Deleting:", filePath);

            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
                console.log("File deleted successfully");
            } else {
                console.log("File not found");
            }
        }

        await stusent.findByIdAndDelete(id);

        return res.status(200).json({
            success: true,
            message: "product deleted successfully",
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }

}
}
module.exports = new StudentController()