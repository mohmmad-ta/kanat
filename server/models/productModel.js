const mongoose = require('mongoose');
const slugify = require('slugify');

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'يجب إدخال اسم'],
            trim: true,
            maxlength: [40, 'اسم الوجبة يجب ألا يزيد عن 40 حرفًا'],
            minlength: [3, 'اسم الوجبة يجب ألا يقل عن 3 أحرف'],
        },
        slug: String,
        price: {
            type: Number,
            required: [true, 'يجب إدخال سعر']
        },

        discount: {
            type: Number,
            trim: true,
            enum: [0, 10, 15, 20, 25, 30, 35, 40, 45, 50],
            default: 0
        },
        description: {
            type: String,
            trim: true,
        },
        category: {
            type: mongoose.Schema.ObjectId,
            required: [true, 'يجب إدخال الصنف'],
            ref: "Category"
        },
        image: {
            type: String,
            required: [true, 'يجب إدخال صورة للوجبة']
        },
        usageArea: {
            type: Number,
            required: [true, 'يجب إدخال المساحة']
        },
        ratingsAverage: {
            type: Number,
            default: 1,
            min: [1, 'التقييم يجب أن يكون أكبر من 1.0'],
            max: [5, 'التقييم يجب أن يكون أقل من 5.0'],
            set: (val) => Math.round(val * 10) / 10, // round to 1 decimal
        },
        ratingsQuantity: {
            type: Number,
            default: 0,
        },
        createdAt: {
            type: Date,
            default: Date.now(),
            select: false
        },
    },
    {
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    }
);


// tourSchema.index({ price: 1 });
productSchema.index({ price: 1, ratingsAverage: -1 });
productSchema.index({ slug: 1 });

// DOCUMENT MIDDLEWARE: runs before .save() and .create()
productSchema.pre('save', function(next) {
    this.slug = slugify(this.name, { lower: true });
    next();
});

productSchema.pre(/^find/, function(next) {
    this.populate({
        path: 'category',
        select: '-__v -createdAt -updatedAt'
    })

    next();
});

productSchema.post(/^find/, function(docs, next) {
    console.log(`Query took ${Date.now() - this.start} milliseconds!`);
    next();
});

const Product = mongoose.model('Meal', productSchema);

module.exports = Product;