'use client'

import { useState } from 'react'
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from '@headlessui/react'

import { RxCross2 } from 'react-icons/rx'
import { HiChevronDown, HiAdjustments, HiMinus, HiPlus, HiViewGrid } from 'react-icons/hi'
import { HiSquares2X2 } from 'react-icons/hi2'

const sortOptions = [
  { name: 'Most Popular', href: '#', current: true },
  { name: 'Best Rating', href: '#', current: false },
  { name: 'Newest', href: '#', current: false },
  { name: 'Price: Low to High', href: '#', current: false },
  { name: 'Price: High to Low', href: '#', current: false },
]

const subCategories = [
  { name: 'Totes', href: '#' },
  { name: 'Backpacks', href: '#' },
  { name: 'Travel Bags', href: '#' },
  { name: 'Hip Bags', href: '#' },
  { name: 'Laptop Sleeves', href: '#' },
]

const filters = [
  {
    id: 'color',
    name: 'Color',
    options: [
      { value: 'white', label: 'White', checked: false },
      { value: 'beige', label: 'Beige', checked: false },
      { value: 'blue', label: 'Blue', checked: true },
      { value: 'brown', label: 'Brown', checked: false },
      { value: 'green', label: 'Green', checked: false },
      { value: 'purple', label: 'Purple', checked: false },
    ],
  },
  {
    id: 'category',
    name: 'Category',
    options: [
      { value: 'new-arrivals', label: 'New Arrivals', checked: false },
      { value: 'sale', label: 'Sale', checked: false },
      { value: 'travel', label: 'Travel', checked: true },
      { value: 'organization', label: 'Organization', checked: false },
      { value: 'accessories', label: 'Accessories', checked: false },
    ],
  },
  {
    id: 'size',
    name: 'Size',
    options: [
      { value: '2l', label: '2L', checked: false },
      { value: '6l', label: '6L', checked: false },
      { value: '12l', label: '12L', checked: false },
      { value: '18l', label: '18L', checked: false },
      { value: '20l', label: '20L', checked: false },
      { value: '40l', label: '40L', checked: true },
    ],
  },
]

function classNames(...classes) {
  return classes.filter(Boolean).join(' ')
}

export default function Example() {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  return (
    <div className="bg-white">
      <div>
        {/* Mobile filter dialog */}
        <Dialog open={mobileFiltersOpen} onClose={setMobileFiltersOpen} className="relative z-40 lg:hidden">
          <DialogBackdrop className="fixed inset-0 bg-black/30" />
          <div className="fixed inset-0 z-40 flex">
            <DialogPanel className="relative ml-auto flex size-full max-w-xs transform flex-col overflow-y-auto bg-white py-6 pb-12 shadow-xl rounded-l-2xl">
              <div className="flex items-center justify-between px-4">
                <h2 className="text-xl font-semibold text-orange-600">Filters</h2>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="rounded-full p-2 text-orange-600 hover:bg-orange-100"
                >
                  <span className="sr-only">Close menu</span>
                  <RxCross2 className="size-6" />
                </button>
              </div>

              {/* Mobile filters */}
              <form className="mt-4 border-t border-gray-200">
                <ul role="list" className="px-4 py-4 space-y-4 text-base font-medium text-gray-900">
                  {subCategories.map((category) => (
                    <li key={category.name}>
                      <a href={category.href} className="block rounded-lg px-3 py-2 hover:bg-orange-50 hover:text-orange-600">
                        {category.name}
                      </a>
                    </li>
                  ))}
                </ul>

                {filters.map((section) => (
                  <Disclosure key={section.id} as="div" className="border-t border-gray-200 px-4 py-6">
                    <h3>
                      <DisclosureButton className="group flex w-full items-center justify-between text-gray-700 hover:text-orange-600">
                        <span className="text-base font-semibold">{section.name}</span>
                        <span className="ml-4 flex items-center">
                          <HiPlus className="size-5 group-data-open:hidden" />
                          <HiMinus className="size-5 hidden group-data-open:block" />
                        </span>
                      </DisclosureButton>
                    </h3>
                    <DisclosurePanel className="pt-4">
                      <div className="space-y-4">
                        {section.options.map((option, idx) => (
                          <div key={option.value} className="flex items-center">
                            <input
                              id={`filter-mobile-${section.id}-${idx}`}
                              name={`${section.id}[]`}
                              type="checkbox"
                              defaultChecked={option.checked}
                              className="h-4 w-4 rounded text-orange-600 focus:ring-orange-500"
                            />
                            <label htmlFor={`filter-mobile-${section.id}-${idx}`} className="ml-3 text-gray-600">
                              {option.label}
                            </label>
                          </div>
                        ))}
                      </div>
                    </DisclosurePanel>
                  </Disclosure>
                ))}
              </form>
            </DialogPanel>
          </div>
        </Dialog>

        {/* Main content */}
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <section aria-labelledby="products-heading" className="pt-6 pb-24">
            <h2 id="products-heading" className="sr-only">
              Products
            </h2>

            <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-4">
              
              {/* Filters sidebar */}
              <form className="hidden lg:block">
                <h3 className="sr-only">Categories</h3>
                <ul role="list" className="space-y-4 border-b border-gray-200 pb-6 text-sm font-medium text-gray-900">
                  {subCategories.map((category) => (
                    <li key={category.name}>
                      <a href={category.href} className="block rounded-md px-2 py-1 hover:bg-orange-50 hover:text-orange-600">
                        {category.name}
                      </a>
                    </li>
                  ))}
                </ul>

                {filters.map((section) => (
                  <Disclosure key={section.id} as="div" className="border-b border-gray-200 py-6">
                    <h3>
                      <DisclosureButton className="group flex w-full items-center justify-between text-gray-700 hover:text-orange-600">
                        <span className="text-sm font-semibold">{section.name}</span>
                        <span className="ml-4 flex items-center">
                          <HiPlus className="size-5 group-data-open:hidden" />
                          <HiMinus className="size-5 hidden group-data-open:block" />
                        </span>
                      </DisclosureButton>
                    </h3>
                    <DisclosurePanel className="pt-4">
                      <div className="space-y-4">
                        {section.options.map((option, idx) => (
                          <div key={option.value} className="flex items-center">
                            <input
                              id={`filter-${section.id}-${idx}`}
                              name={`${section.id}[]`}
                              type="checkbox"
                              defaultChecked={option.checked}
                              className="h-4 w-4 rounded text-orange-600 focus:ring-orange-500"
                            />
                            <label htmlFor={`filter-${section.id}-${idx}`} className="ml-3 text-gray-600">
                              {option.label}
                            </label>
                          </div>
                        ))}
                      </div>
                    </DisclosurePanel>
                  </Disclosure>
                ))}
              </form>

              {/* Product grid */}
              <div className="lg:col-span-3">
                {/* Add your products grid here */}
              </div>

            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
