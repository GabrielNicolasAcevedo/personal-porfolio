import {
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineUser,
  HiOutlineLocationMarker,
} from 'react-icons/hi'

const info = [
  {
    icon: HiOutlineUser,
    label: 'Availability',
    value: 'Open to Opportunities',
  },
  {
    icon: HiOutlineMail,
    label: 'Email',
    value: 'gabriel.acevedo.dev@gmail.com',
  },
  {
    icon: HiOutlinePhone,
    label: 'Phone',
    value: '+54 341 660 3357',
  },
  {
    icon: HiOutlineLocationMarker,
    label: 'Location',
    value: 'Rosario, Argentina',
  },
]

const Info = () => {
  return (
    <div className="grid w-full max-w-[600px] mx-auto grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8 justify-items-center sm:justify-items-start">
      {info.map((item) => {
        const Icon = item.icon

        return (
          <div
            key={item.label}
            className="w-full max-w-[280px] flex items-start gap-4"
          >
            <Icon className="text-2xl mt-1 text-accent shrink-0" />

            <div className="min-w-0">
              <p className="text-lg font-semibold">{item.label}</p>
              <p className="break-words">{item.value}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default Info