import * as yup from 'yup';


export const invoiceSchema = yup.object().shape({
    username: yup.string(),
    email: yup.string().email('وارد کردن ایمیل الزامی است').required(),
    phoneNumber: yup.string().min(11).max(11),
    discountCode: yup.string(),
    description: yup.string()
})

export const accountRechargeSchema = yup.object().shape({
    loginAddress: yup.string().required('وارد کردن آدرس سایت هدف الزامی است'),
    userSiteId: yup.string().required('وارد کردن آی دی الزامی است'),
    userSitePassword: yup.string().required('وارد کردن پسورد الزامی است'),
    productPrice: yup.string().required(),
    payUnit: yup.string().required('وارد کردن واحد پرداختی الزامی است')
})

export const tetherSchemas = yup.object().shape({
    tetherAmount: yup.number().required('مقدار را به صورت عدد وارد کنید.')
}) 