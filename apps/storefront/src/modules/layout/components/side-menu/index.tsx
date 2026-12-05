"use client"

import { Popover, PopoverPanel } from "@headlessui/react"
import useToggleState from "@lib/hooks/use-toggle-state"
import { ArrowRightMini, XMark } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Text, clx } from "@modules/common/components/ui"
import CountrySelect from "../country-select"
import LanguageSelect from "../language-select"
import { Locale } from "@lib/data/locales"


const SideMenuItems = {
  Home: "/",
  Store: "/store",
  Account: "/account",
  Cart: "/cart",
}

type SideMenuProps = {
  regions: HttpTypes.StoreRegion[] | null
  locales: Locale[] | null
  currentLocale: string | null
}

const SideMenu = ({ regions, locales, currentLocale }: SideMenuProps) => {
  const countryToggleState = useToggleState()
  const languageToggleState = useToggleState()

  return (
    <div className="h-full">
      <div className="flex items-center h-full">
        <Popover className="h-full flex">
          {({ close }) => (
            <>
              <div className="relative flex h-full items-center">
                <Popover.Button
                  data-testid="nav-menu-button"
                  className="relative inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-stone-700 transition-colors duration-200 hover:bg-stone-100 hover:text-stone-950 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:ring-offset-2"
                >
                  Menu
                </Popover.Button>
              </div>

              <PopoverPanel className="absolute left-0 top-full z-[60] mt-2 w-[min(22rem,calc(100vw-2rem))] text-sm">
                  <div
                    data-testid="nav-menu-popup"
                    className="rounded-2xl border border-stone-200 bg-white p-5 text-stone-900 shadow-[0_18px_50px_rgba(28,25,23,0.16)]"
                  >
                    <div className="flex justify-between border-b border-stone-200 pb-4" id="xmark">
                      <span className="text-sm font-semibold">Menu</span>
                      <button data-testid="close-menu-button" onClick={close} aria-label="Close menu" className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-stone-600 hover:bg-stone-100 hover:text-stone-950 focus:outline-none focus:ring-2 focus:ring-amber-700">
                        <XMark />
                      </button>
                    </div>
                    <ul className="mt-4 flex flex-col gap-1">
                      {Object.entries(SideMenuItems).map(([name, href]) => {
                        return (
                          <li key={name}>
                            <LocalizedClientLink
                              href={href}
                              className="flex min-h-11 items-center rounded-lg px-3 text-base font-medium hover:bg-stone-100"
                              onClick={close}
                              data-testid={`${name.toLowerCase()}-link`}
                            >
                              {name}
                            </LocalizedClientLink>
                          </li>
                        )
                      })}
                    </ul>
                    <div className="mt-5 flex flex-col gap-y-4 border-t border-stone-200 pt-4 text-stone-700">
                      {!!locales?.length && (
                        <div
                          className="flex justify-between"
                          onMouseEnter={languageToggleState.open}
                          onMouseLeave={languageToggleState.close}
                        >
                          <LanguageSelect
                            toggleState={languageToggleState}
                            locales={locales}
                            currentLocale={currentLocale}
                          />
                          <ArrowRightMini
                            className={clx(
                              "transition-transform duration-150",
                              languageToggleState.state ? "-rotate-90" : ""
                            )}
                          />
                        </div>
                      )}
                      <div
                        className="flex justify-between"
                        onMouseEnter={countryToggleState.open}
                        onMouseLeave={countryToggleState.close}
                      >
                        {regions && (
                          <CountrySelect
                            toggleState={countryToggleState}
                            regions={regions}
                          />
                        )}
                        <ArrowRightMini
                          className={clx(
                            "transition-transform duration-150",
                            countryToggleState.state ? "-rotate-90" : ""
                          )}
                        />
                      </div>
                      <Text className="text-small-regular text-stone-500">
                        © {new Date().getFullYear()} COMMERCEPILOT. All rights
                        reserved.
                      </Text>
                    </div>
                  </div>
                </PopoverPanel>
            </>
          )}
        </Popover>
      </div>
    </div>
  )
}

export default SideMenu
