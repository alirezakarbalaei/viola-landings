import React, {Fragment} from 'react'
import MainCard from './muiObjects/MainCard'

function MiddleCards() {
  return (
    <Fragment>
        <MainCard iconPath="/assets/middleCards/dropbox.svg" iconOverlayPath="/assets/middleCards/dropbox-overlay.svg" title="خرید از سایت های خارجی" description="
            اگر به دنبال کالایی هستید که آن را در ایران نمی‌یابید یا قیمت کالا با نرخ جهانی آن تفاوت فاحش دارد، می‌توانید درخواست دهید تا آن را از سایت مدنظرتون برای شما خریداری کنیم و به دست شما برسانیم. کافی است لینک کالای موردنظر در سایت را به ما بدهید تا آن کالا را پس از انجام کلیه امور مربوط به ارسال، درب منزل به دست شما برسانیم.
            " />
        <MainCard invert={true} iconPath="/assets/middleCards/paypal.svg" iconOverlayPath="/assets/middleCards/paypal-overlay.svg" title="خرید از سایت های خارجی" description="
            اگر به دنبال کالایی هستید که آن را در ایران نمی‌یابید یا قیمت کالا با نرخ جهانی آن تفاوت فاحش دارد، می‌توانید درخواست دهید تا آن را از سایت مدنظرتون برای شما خریداری کنیم و به دست شما برسانیم. کافی است لینک کالای موردنظر در سایت را به ما بدهید تا آن کالا را پس از انجام کلیه امور مربوط به ارسال، درب منزل به دست شما برسانیم.
            " />
        <MainCard invert={false} iconPath="/assets/middleCards/coin.svg" iconOverlayPath="/assets/middleCards/coin-overlay.svg" title="خرید از سایت های خارجی" description="
            اگر به دنبال کالایی هستید که آن را در ایران نمی‌یابید یا قیمت کالا با نرخ جهانی آن تفاوت فاحش دارد، می‌توانید درخواست دهید تا آن را از سایت مدنظرتون برای شما خریداری کنیم و به دست شما برسانیم. کافی است لینک کالای موردنظر در سایت را به ما بدهید تا آن کالا را پس از انجام کلیه امور مربوط به ارسال، درب منزل به دست شما برسانیم.
            " />
    </Fragment>
  )
}

export default MiddleCards