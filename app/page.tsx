import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  CheckCircle,
  Clock,
  Mail,
  MapPin,
  Phone,
  Play,
  Star,
  Trophy,
  Users,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function PingPongWebsite() {
  return (
    <div
      className='bg-gradient-to-br from-blue-50 to-green-50 min-h-screen'
      dir='rtl'
    >
      {/* Header */}
      <header className='bg-white shadow-sm border-b'>
        <div className='mx-auto px-4 py-4 container'>
          <div className='flex justify-between items-center'>
            <div className='flex items-center gap-3'>
              <div className='flex justify-center items-center bg-gradient-to-r from-blue-600 to-green-600 rounded-full w-10 h-10'>
                <Trophy className='w-6 h-6 text-white' />
              </div>
              <div>
                <h1 className='font-bold text-gray-900 text-xl'>
                  آکادمی پینگ پنگ ایران
                </h1>
                <p className='text-gray-600 text-sm'>
                  مرکز تخصصی آموزش تنیس روی میز
                </p>
              </div>
            </div>
            <nav className='hidden md:flex items-center gap-8'>
              <Link
                href='#home'
                className='font-medium text-gray-700 hover:text-blue-600 transition-colors'
              >
                خانه
              </Link>
              <Link
                href='#courses'
                className='font-medium text-gray-700 hover:text-blue-600 transition-colors'
              >
                دوره‌ها
              </Link>
              <Link
                href='#about'
                className='font-medium text-gray-700 hover:text-blue-600 transition-colors'
              >
                درباره ما
              </Link>
              <Link
                href='#contact'
                className='font-medium text-gray-700 hover:text-blue-600 transition-colors'
              >
                تماس
              </Link>
              <Button className='bg-gradient-to-r from-blue-600 hover:from-blue-700 to-green-600 hover:to-green-700'>
                ثبت نام
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id='home' className='px-4 py-20'>
        <div className='mx-auto container'>
          <div className='items-center gap-12 grid lg:grid-cols-2'>
            <div className='space-y-8'>
              <div className='space-y-4'>
                <Badge className='bg-blue-100 hover:bg-blue-100 text-blue-800'>
                  🏆 بهترین آکادمی پینگ پنگ کشور
                </Badge>
                <h1 className='font-bold text-gray-900 text-4xl lg:text-6xl leading-tight'>
                  آموزش حرفه‌ای
                  <span className='bg-clip-text bg-gradient-to-r from-blue-600 to-green-600 text-transparent'>
                    {' '}
                    پینگ پنگ
                  </span>
                </h1>
                <p className='text-gray-600 text-xl leading-relaxed'>
                  از مبتدی تا حرفه‌ای! با مربیان مجرب و تکنیک‌های روز دنیا،
                  مهارت‌های خود را در تنیس روی میز به سطح بعدی برسانید.
                </p>
              </div>

              <div className='flex sm:flex-row flex-col gap-4'>
                <Button
                  size='lg'
                  className='bg-gradient-to-r from-blue-600 hover:from-blue-700 to-green-600 hover:to-green-700 px-8 py-3 text-lg'
                >
                  <Play className='ml-2 w-5 h-5' />
                  شروع آموزش
                </Button>
                <Button
                  size='lg'
                  variant='outline'
                  className='px-8 py-3 border-2 text-lg'
                >
                  مشاهده دوره‌ها
                </Button>
              </div>

              <div className='gap-8 grid grid-cols-3 pt-8'>
                <div className='text-center'>
                  <div className='font-bold text-blue-600 text-3xl'>500+</div>
                  <div className='text-gray-600'>دانش‌آموز</div>
                </div>
                <div className='text-center'>
                  <div className='font-bold text-green-600 text-3xl'>15+</div>
                  <div className='text-gray-600'>سال تجربه</div>
                </div>
                <div className='text-center'>
                  <div className='font-bold text-purple-600 text-3xl'>98%</div>
                  <div className='text-gray-600'>رضایت</div>
                </div>
              </div>
            </div>

            <div className='relative'>
              <div className='z-10 relative'>
                <Image
                  src='./img/hero.jpg'
                  alt='آموزش پینگ پنگ'
                  width={500}
                  height={600}
                  className='shadow-2xl rounded-2xl'
                />
              </div>
              <div className='-top-4 -right-4 -z-10 absolute bg-gradient-to-r from-blue-200 to-green-200 rounded-2xl w-full h-full'></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className='bg-white py-20'>
        <div className='mx-auto px-4 container'>
          <div className='mb-16 text-center'>
            <h2 className='mb-4 font-bold text-gray-900 text-3xl lg:text-4xl'>
              چرا آکادمی پینگ پنگ ایران؟
            </h2>
            <p className='mx-auto max-w-3xl text-gray-600 text-xl'>
              با بهترین امکانات و مربیان مجرب، تجربه‌ای بی‌نظیر از آموزش پینگ
              پنگ داشته باشید
            </p>
          </div>

          <div className='gap-8 grid md:grid-cols-2 lg:grid-cols-4'>
            <Card className='hover:shadow-lg p-6 text-center transition-shadow'>
              <CardHeader>
                <div className='flex justify-center items-center bg-blue-100 mx-auto mb-4 rounded-full w-16 h-16'>
                  <Users className='w-8 h-8 text-blue-600' />
                </div>
                <CardTitle className='text-xl'>مربیان مجرب</CardTitle>
              </CardHeader>
              <CardContent>
                <p className='text-gray-600'>
                  مربیان دارای مدرک بین‌المللی و سال‌ها تجربه در آموزش
                </p>
              </CardContent>
            </Card>

            <Card className='hover:shadow-lg p-6 text-center transition-shadow'>
              <CardHeader>
                <div className='flex justify-center items-center bg-green-100 mx-auto mb-4 rounded-full w-16 h-16'>
                  <Trophy className='w-8 h-8 text-green-600' />
                </div>
                <CardTitle className='text-xl'>تجهیزات حرفه‌ای</CardTitle>
              </CardHeader>
              <CardContent>
                <p className='text-gray-600'>
                  میزها و تجهیزات استاندارد بین‌المللی برای بهترین تجربه آموزش
                </p>
              </CardContent>
            </Card>

            <Card className='hover:shadow-lg p-6 text-center transition-shadow'>
              <CardHeader>
                <div className='flex justify-center items-center bg-purple-100 mx-auto mb-4 rounded-full w-16 h-16'>
                  <Clock className='w-8 h-8 text-purple-600' />
                </div>
                <CardTitle className='text-xl'>برنامه انعطاف‌پذیر</CardTitle>
              </CardHeader>
              <CardContent>
                <p className='text-gray-600'>
                  کلاس‌های صبح، عصر و شب متناسب با برنامه شما
                </p>
              </CardContent>
            </Card>

            <Card className='hover:shadow-lg p-6 text-center transition-shadow'>
              <CardHeader>
                <div className='flex justify-center items-center bg-orange-100 mx-auto mb-4 rounded-full w-16 h-16'>
                  <Star className='w-8 h-8 text-orange-600' />
                </div>
                <CardTitle className='text-xl'>پیشرفت تضمینی</CardTitle>
              </CardHeader>
              <CardContent>
                <p className='text-gray-600'>
                  روش‌های آموزشی علمی و مدرن برای پیشرفت سریع و مؤثر
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id='courses' className='bg-gray-50 py-20'>
        <div className='mx-auto px-4 container'>
          <div className='mb-16 text-center'>
            <h2 className='mb-4 font-bold text-gray-900 text-3xl lg:text-4xl'>
              دوره‌های آموزشی
            </h2>
            <p className='text-gray-600 text-xl'>
              از مبتدی تا حرفه‌ای، دوره مناسب خود را انتخاب کنید
            </p>
          </div>

          <div className='gap-8 grid md:grid-cols-2 lg:grid-cols-3'>
            <Card className='hover:shadow-xl overflow-hidden transition-shadow'>
              <div className='relative h-48'>
                <Image
                  src='./img/c1.jpg'
                  alt='دوره مبتدی'
                  fill
                  className='object-cover'
                />
                <Badge className='top-4 right-4 absolute bg-green-500'>
                  محبوب
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className='text-xl'>دوره مبتدی</CardTitle>
                <CardDescription>
                  آموزش اصول پایه و تکنیک‌های ابتدایی پینگ پنگ
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-4'>
                <div className='flex items-center gap-2'>
                  <CheckCircle className='w-5 h-5 text-green-500' />
                  <span>آموزش نحوه نگه داشتن راکت</span>
                </div>
                <div className='flex items-center gap-2'>
                  <CheckCircle className='w-5 h-5 text-green-500' />
                  <span>تکنیک‌های ضربه پایه</span>
                </div>
                <div className='flex items-center gap-2'>
                  <CheckCircle className='w-5 h-5 text-green-500' />
                  <span>قوانین بازی</span>
                </div>
                <div className='flex justify-between items-center pt-4'>
                  <div>
                    <span className='font-bold text-blue-600 text-2xl'>
                      ۱,۲۰۰,۰۰۰
                    </span>
                    <span className='text-gray-600'> تومان</span>
                  </div>
                  <Button>ثبت نام</Button>
                </div>
              </CardContent>
            </Card>

            <Card className='hover:shadow-xl overflow-hidden transition-shadow'>
              <div className='relative h-48'>
                <Image
                  src='./img/c2.jpg'
                  alt='دوره متوسط'
                  fill
                  className='object-cover'
                />
                <Badge className='top-4 right-4 absolute bg-blue-500'>
                  پیشنهادی
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className='text-xl'>دوره متوسط</CardTitle>
                <CardDescription>
                  تکنیک‌های پیشرفته و استراتژی‌های بازی
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-4'>
                <div className='flex items-center gap-2'>
                  <CheckCircle className='w-5 h-5 text-green-500' />
                  <span>ضربات اسپین و تاپ اسپین</span>
                </div>
                <div className='flex items-center gap-2'>
                  <CheckCircle className='w-5 h-5 text-green-500' />
                  <span>تاکتیک‌های دفاعی و تهاجمی</span>
                </div>
                <div className='flex items-center gap-2'>
                  <CheckCircle className='w-5 h-5 text-green-500' />
                  <span>بازی دوبل</span>
                </div>
                <div className='flex justify-between items-center pt-4'>
                  <div>
                    <span className='font-bold text-blue-600 text-2xl'>
                      ۱,۸۰۰,۰۰۰
                    </span>
                    <span className='text-gray-600'> تومان</span>
                  </div>
                  <Button>ثبت نام</Button>
                </div>
              </CardContent>
            </Card>

            <Card className='hover:shadow-xl overflow-hidden transition-shadow'>
              <div className='relative h-48'>
                <Image
                  src='./img/c3.jpg'
                  alt='دوره حرفه‌ای'
                  fill
                  className='object-cover'
                />
                <Badge className='top-4 right-4 absolute bg-purple-500'>
                  حرفه‌ای
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className='text-xl'>دوره حرفه‌ای</CardTitle>
                <CardDescription>
                  آماده‌سازی برای مسابقات و بازی در سطح حرفه‌ای
                </CardDescription>
              </CardHeader>
              <CardContent className='space-y-4'>
                <div className='flex items-center gap-2'>
                  <CheckCircle className='w-5 h-5 text-green-500' />
                  <span>تکنیک‌های پیشرفته اسپین</span>
                </div>
                <div className='flex items-center gap-2'>
                  <CheckCircle className='w-5 h-5 text-green-500' />
                  <span>آمادگی روانی مسابقات</span>
                </div>
                <div className='flex items-center gap-2'>
                  <CheckCircle className='w-5 h-5 text-green-500' />
                  <span>تحلیل ویدئویی بازی</span>
                </div>
                <div className='flex justify-between items-center pt-4'>
                  <div>
                    <span className='font-bold text-blue-600 text-2xl'>
                      ۲,۵۰۰,۰۰۰
                    </span>
                    <span className='text-gray-600'> تومان</span>
                  </div>
                  <Button>ثبت نام</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id='about' className='bg-white py-20'>
        <div className='mx-auto px-4 container'>
          <div className='items-center gap-12 grid lg:grid-cols-2'>
            <div>
              <h2 className='mb-6 font-bold text-gray-900 text-3xl lg:text-4xl'>
                درباره آکادمی پینگ پنگ ایران
              </h2>
              <p className='mb-6 text-gray-600 text-lg leading-relaxed'>
                آکادمی پینگ پنگ ایران با بیش از ۱۵ سال تجربه در آموزش تنیس روی
                میز، مرکز تخصصی آموزش این ورزش هیجان‌انگیز محسوب می‌شود. ما با
                ارائه آموزش‌های علمی و استفاده از جدیدترین روش‌های تمرینی،
                دانش‌آموزان خود را از سطح مبتدی تا حرفه‌ای همراهی می‌کنیم.
              </p>
              <p className='mb-8 text-gray-600 text-lg leading-relaxed'>
                تیم مربیان ما شامل قهرمانان ملی و بین‌المللی است که با تجربه و
                دانش خود، بهترین آموزش‌ها را ارائه می‌دهند.
              </p>

              <div className='gap-6 grid grid-cols-2'>
                <div className='bg-blue-50 p-4 rounded-lg text-center'>
                  <div className='mb-2 font-bold text-blue-600 text-2xl'>
                    500+
                  </div>
                  <div className='text-gray-700'>دانش‌آموز موفق</div>
                </div>
                <div className='bg-green-50 p-4 rounded-lg text-center'>
                  <div className='mb-2 font-bold text-green-600 text-2xl'>
                    50+
                  </div>
                  <div className='text-gray-700'>مدال و جایزه</div>
                </div>
              </div>
            </div>

            <div className='relative'>
              <Image
                src='./img/about.jpg'
                alt='آکادمی پینگ پنگ'
                width={600}
                height={500}
                className='shadow-xl rounded-2xl'
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='bg-gradient-to-r from-blue-600 to-green-600 py-20'>
        <div className='mx-auto px-4 text-center container'>
          <h2 className='mb-6 font-bold text-white text-3xl lg:text-4xl'>
            آماده شروع هستید؟
          </h2>
          <p className='mx-auto mb-8 max-w-2xl text-blue-100 text-xl'>
            همین امروز اولین قدم را برای یادگیری پینگ پنگ بردارید و به جمع
            دانش‌آموزان موفق ما بپیوندید
          </p>

          <div className='flex sm:flex-row flex-col justify-center items-center gap-4 mx-auto max-w-md'>
            <Input
              placeholder='شماره تماس خود را وارد کنید'
              className='bg-white text-gray-900 text-right'
            />
            <Button
              size='lg'
              className='bg-white hover:bg-gray-100 text-blue-600 whitespace-nowrap'
            >
              درخواست مشاوره
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id='contact' className='bg-gray-50 py-20'>
        <div className='mx-auto px-4 container'>
          <div className='mb-16 text-center'>
            <h2 className='mb-4 font-bold text-gray-900 text-3xl lg:text-4xl'>
              تماس با ما
            </h2>
            <p className='text-gray-600 text-xl'>
              برای کسب اطلاعات بیشتر با ما در ارتباط باشید
            </p>
          </div>

          <div className='gap-8 grid md:grid-cols-3'>
            <Card className='p-8 text-center'>
              <div className='flex justify-center items-center bg-blue-100 mx-auto mb-4 rounded-full w-16 h-16'>
                <Phone className='w-8 h-8 text-blue-600' />
              </div>
              <h3 className='mb-2 font-bold text-xl'>تلفن تماس</h3>
              <p className='text-gray-600'>۰۲۱-۱۲۳۴۵۶۷۸</p>
              <p className='text-gray-600'>۰۹۱۲-۱۲۳۴۵۶۷</p>
            </Card>

            <Card className='p-8 text-center'>
              <div className='flex justify-center items-center bg-green-100 mx-auto mb-4 rounded-full w-16 h-16'>
                <Mail className='w-8 h-8 text-green-600' />
              </div>
              <h3 className='mb-2 font-bold text-xl'>ایمیل</h3>
              <p className='text-gray-600'>info@pingpong-iran.com</p>
              <p className='text-gray-600'>academy@pingpong-iran.com</p>
            </Card>

            <Card className='p-8 text-center'>
              <div className='flex justify-center items-center bg-purple-100 mx-auto mb-4 rounded-full w-16 h-16'>
                <MapPin className='w-8 h-8 text-purple-600' />
              </div>
              <h3 className='mb-2 font-bold text-xl'>آدرس</h3>
              <p className='text-gray-600'>تهران، خیابان ولیعصر</p>
              <p className='text-gray-600'>مجموعه ورزشی آزادی</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className='bg-gray-900 py-12 text-white'>
        <div className='mx-auto px-4 container'>
          <div className='gap-8 grid md:grid-cols-4'>
            <div>
              <div className='flex items-center gap-3 mb-4'>
                <div className='flex justify-center items-center bg-gradient-to-r from-blue-600 to-green-600 rounded-full w-10 h-10'>
                  <Trophy className='w-6 h-6 text-white' />
                </div>
                <div>
                  <h3 className='font-bold text-lg'>آکادمی پینگ پنگ ایران</h3>
                </div>
              </div>
              <p className='text-gray-400'>
                مرکز تخصصی آموزش تنیس روی میز با بیش از ۱۵ سال تجربه
              </p>
            </div>

            <div>
              <h4 className='mb-4 font-bold text-lg'>دوره‌ها</h4>
              <ul className='space-y-2 text-gray-400'>
                <li>
                  <Link href='#' className='hover:text-white transition-colors'>
                    دوره مبتدی
                  </Link>
                </li>
                <li>
                  <Link href='#' className='hover:text-white transition-colors'>
                    دوره متوسط
                  </Link>
                </li>
                <li>
                  <Link href='#' className='hover:text-white transition-colors'>
                    دوره حرفه‌ای
                  </Link>
                </li>
                <li>
                  <Link href='#' className='hover:text-white transition-colors'>
                    کلاس خصوصی
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className='mb-4 font-bold text-lg'>خدمات</h4>
              <ul className='space-y-2 text-gray-400'>
                <li>
                  <Link href='#' className='hover:text-white transition-colors'>
                    آموزش گروهی
                  </Link>
                </li>
                <li>
                  <Link href='#' className='hover:text-white transition-colors'>
                    آموزش خصوصی
                  </Link>
                </li>
                <li>
                  <Link href='#' className='hover:text-white transition-colors'>
                    کمپ تابستانی
                  </Link>
                </li>
                <li>
                  <Link href='#' className='hover:text-white transition-colors'>
                    مسابقات
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className='mb-4 font-bold text-lg'>تماس با ما</h4>
              <ul className='space-y-2 text-gray-400'>
                <li>تلفن: ۰۲۱-۱۲۳۴۵۶۷۸</li>
                <li>موبایل: ۰۹۱۲-۱۲۳۴۵۶۷</li>
                <li>ایمیل: info@pingpong-iran.com</li>
              </ul>
            </div>
          </div>

          <div className='mt-8 pt-8 border-gray-800 border-t text-gray-400 text-center'>
            <p>&copy; ۱۴۰۳ آکادمی پینگ پنگ ایران. تمامی حقوق محفوظ است.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
