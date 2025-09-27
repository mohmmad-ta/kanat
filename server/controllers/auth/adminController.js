const User = require('../../models/auth/userModel');
const Admin = require('../../models/auth/adminModel');
const catchAsync = require('../../utils/catchAsync');
const SupAdmin = require("../../models/auth/supAdminModel");
const factory = require('./../handlerFactory');

exports.getMeAdmin = async (req, res, next) => {
    req.params.id = req.user.id;
    const user = await Admin.findById(req.params.id);
    res.status(200).json({
        status: 'success',
        data: user
    });
};


// ###  === CRUD User ===  ###
exports.adminGetUser = factory.getOne(User);
exports.adminGetAllUsers = factory.getAll(User);

// Do NOT update passwords with this!
exports.adminUpdateUser = factory.updateOne(User);
exports.adminDeleteUser = factory.deleteOne(User);


// ### === CRUD SupAdmin === ###
exports.adminGetSupAdmin = async (req, res, next) => {
    const user = await SupAdmin.findById(req.params.id).populate('product')
    res.status(200).json({
        status: 'success',
        data: user
    });
};
exports.adminGetAllSupAdmin = factory.getAll(SupAdmin);

// Do NOT update passwords with this!
exports.adminUpdateSupAdmin = factory.updateOne(SupAdmin);
exports.adminDeleteSupAdmin = factory.deleteOne(SupAdmin);
