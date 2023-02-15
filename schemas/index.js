import * as yup from 'yup';


export const invoiceSchema = yup.object().shape({
    userName: yup.string(),
    email: yup.string().email('وارد کردن ایمیل الزامی است').required(),
    phoneNumber: yup.string().min(11).max(11),
    discountCode: yup.string(),
    description: yup.string()
})

export const accountRechargeSchema = yup.object().shape({
    loginAddress: yup.string().required('وارد کردن آدرس سایت هدف الزامی است'),
    userSiteId: yup.string().required('وارد کردن آی دی الزامی است'),
    userSitePassword: yup.string().required('وارد کردن پسورد الزامی است'),
    paymantAddressOfSite: yup.string().required('وارد کردن آدرس صفحه پرداخت سایت مورد نظر الزامی است'),
    productPrice: yup.string().required(),
    payUnit: yup.string().required('وارد کردن واحد پرداختی الزامی است')
})