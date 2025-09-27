const mongoose = require('mongoose');
const bcrypt = require("bcryptjs");
const crypto = require("crypto");

const supAdminSchema = new mongoose.Schema({
        name: {
            type: String,
            required: [true, 'يرجى إدخال اسم'],
            unique: true,
            trim: true,
            maxlength: [40, 'اسم المطعم يجب ألا يزيد عن 40 حرفًا'],
            minlength: [3, 'اسم المطعم يجب ألا يقل عن 3 أحرف']
        },
        phone: {
            type: String,
            trim: true,
            unique: [true, 'رقم الهاتف مسجل مسبقًا'],
            required: [true, 'يرجى إدخال رقم الهاتف']
        },
        image: {
            type: String,
            default: 'https://restaurant.khaleeafashion.com/public/images/users/user.png'
        },
        role: {
            type: String,
            enum: ['supAdmin'],
            default: 'supAdmin'
        },
        active: {
            type: Boolean,
            default: true,
        },
        password: {
            type: String,
            required: [true, 'يرجى إدخال كلمة المرور'],
            minlength: [8, 'كلمة المرور يجب ألا تقل عن 8 أحرف'],
            select: false
        },
        passwordConfirm: {
            type: String,
            required: [true, 'يرجى تأكيد كلمة المرور'],
            validate: {
                validator: function (el) {
                    return el === this.password;
                },
                message: 'كلمتا المرور غير متطابقتين!'
            }
        },
        passwordChangedAt: Date,
        passwordResetToken: String,
        passwordResetExpires: Date,
    },
    {
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    });



supAdminSchema.pre(/^find/, function (next) {
    this.find({active: {$ne: false}})
    next()
})
supAdminSchema.virtual('meal', {
    ref: 'Meal',
    foreignField: 'restaurantId',
    localField: '_id'
});

supAdminSchema.pre('save',  async function (next) {
    if (!this.isModified('password')) return next();

    this.password = await bcrypt.hash(this.password, 12);
    this.passwordConfirm = undefined;
})

supAdminSchema.pre('save', function(next) {
    if (!this.isModified('password') || this.isNew) return next();

    this.passwordChangedAt = Date.now() - 1000;
    next();
});

supAdminSchema.methods.correctPassword = async function(candidatePassword, userPassword) {
    return await bcrypt.compare(candidatePassword, userPassword);
};

supAdminSchema.methods.changedPasswordAfter = function(JWTTimestamp) {
    if (this.passwordChangedAt) {
        const changedTimestamp = parseInt(
            this.passwordChangedAt.getTime() / 1000,
            10
        );

        return JWTTimestamp < changedTimestamp;
    }
    return false;
};

supAdminSchema.methods.createPasswordResetToken = function() {
    const resetToken = crypto.randomBytes(32).toString('hex');

    this.passwordResetToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    this.passwordResetExpires = Date.now() + 10 * 60 * 1000;

    return resetToken;
};

const SupAdmin = mongoose.model('SupAdmin', supAdminSchema);
module.exports = SupAdmin