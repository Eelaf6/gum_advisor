import { useRef, useState } from 'react'
import { FiPlusCircle, FiUpload } from 'react-icons/fi'
import { HiCamera } from 'react-icons/hi2'
import { IoChatbubbleEllipses } from 'react-icons/io5'

function ContributeSection() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [uploadedPreviews, setUploadedPreviews] = useState<string[]>([])

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files
    if (!files || files.length === 0) return

    const newUrls = Array.from(files).map((file) => URL.createObjectURL(file))
    setUploadedPreviews((prev) => [...prev, ...newUrls])
    e.target.value = ''
  }

  function openFilePicker() {
    fileInputRef.current?.click()
  }

  return (
    <section
      id="contribute"
      className="w-full bg-[#FAF8F1] py-16 text-[#14221b] sm:py-20 lg:py-[104px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-24">
        <h2 className="text-[26px] font-bold tracking-tight text-[#14221b] sm:text-[42px]">
          Seen a sale today? Tell us.
        </h2>
        <p className="mt-1.5 text-[13px] text-[#666d68] sm:mt-2 sm:text-sm">
          Prices go through the chat, photos through the Contribute page. A
          person checks both.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 md:mt-10 md:gap-8 lg:min-h-[560px] lg:grid-cols-12 lg:items-stretch">
        {/* Photo */}
        <div className="relative h-[240px] overflow-hidden rounded-3xl sm:h-[320px] lg:col-span-5 lg:h-auto lg:min-h-[380px]">
          <img
            src="/images/gum6.jpeg"
            alt="Sudanese gum arabic held in hands"
            className="h-full w-full object-cover lg:absolute lg:inset-0"
          />
          <span className="absolute bottom-4 left-4 hidden rounded-full bg-black/55 px-3.5 py-1.5 text-xs text-white/90 md:inline-block">
            Sudanese gum arabic · Photo: MOHAMEDOSMAN27, CC BY-SA 4.0
          </span>
        </div>

        {/* Quick action buttons on mobile */}
        <div className="flex flex-col gap-3 md:hidden">
          <a
            href="#ask"
            className="flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-forest-dark"
          >
            <IoChatbubbleEllipses className="h-4 w-4" />
            <span>Share a price in chat</span>
          </a>

          <button
            type="button"
            onClick={openFilePicker}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#dfdacf] bg-white px-6 py-3.5 text-[15px] font-semibold text-[#14221b] transition-colors hover:bg-[#f4f1e8]"
          >
            <HiCamera className="h-4 w-4" />
            <span>Send photos</span>
          </button>
        </div>

        {/* Detailed cards on tablet/desktop */}
        <div className="hidden flex-col gap-6 md:flex lg:col-span-7">
          <div className="flex flex-1 flex-col items-start gap-4 rounded-3xl border border-[#e5e2d9] bg-white p-6 sm:flex-row sm:gap-5 sm:p-8">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f5ebd2] text-[#354c3f]">
              <IoChatbubbleEllipses className="h-5 w-5" />
            </span>

            <div className="flex-1">
              <h3 className="text-[19px] font-bold text-[#14221b]">
                Share a sale price
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5e6560]">
                Tell the chat what you sold and for how much. It checks the
                details with you first.
              </p>

              <div className="mt-5 rounded-xl border border-[#e5e2d9] bg-[#FAF8F1]/60 px-4 py-3 text-sm text-[#5e6560]">
                “I sold 3 qantar hashab in Bara for 510,000”
              </div>

              <a
                href="#ask"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-dark"
              >
                <IoChatbubbleEllipses className="h-4 w-4" />
                <span>Share in the chat</span>
              </a>
            </div>
          </div>

          <div className="flex flex-1 flex-col items-start gap-4 rounded-3xl border border-[#e5e2d9] bg-white p-6 sm:flex-row sm:gap-5 sm:p-8">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f5ebd2] text-[#354c3f]">
              <HiCamera className="h-5 w-5" />
            </span>

            <div className="flex-1">
              <h3 className="text-[19px] font-bold text-[#14221b]">
                Send photos of your gum
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5e6560]">
                Help us build an open photo set of graded gum. Location data is
                removed.
              </p>

              {/* Sample thumbnails and upload trigger */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <img
                  src="/images/gum2.jpeg"
                  alt="Gum arabic sample 1"
                  className="h-16 w-16 rounded-2xl border border-[#e5e2d9] object-cover"
                />
                <img
                  src="/images/gum4.jpeg"
                  alt="Gum arabic sample 2"
                  className="h-16 w-16 rounded-2xl border border-[#e5e2d9] object-cover"
                />

                {uploadedPreviews.map((url, index) => (
                  <img
                    key={url}
                    src={url}
                    alt={`Uploaded gum sample ${index + 1}`}
                    className="h-16 w-16 rounded-2xl border border-[#e5e2d9] object-cover"
                  />
                ))}

                <button
                  type="button"
                  onClick={openFilePicker}
                  aria-label="Add gum photo"
                  className="flex h-16 w-16 cursor-pointer items-center justify-center rounded-2xl border border-dashed border-[#c7c2b6] text-[#666d68] transition-colors hover:border-forest hover:text-forest"
                >
                  <FiPlusCircle className="h-5 w-5" />
                </button>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileChange}
                className="hidden"
              />

              <button
                type="button"
                onClick={openFilePicker}
                className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#dfdacf] bg-white px-5 py-2.5 text-sm font-semibold text-[#14221b] transition-colors hover:bg-[#f4f1e8]"
              >
                <FiUpload className="h-4 w-4" />
                <span>Upload photos</span>
              </button>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  )
}

export default ContributeSection
