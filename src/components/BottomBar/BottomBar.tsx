'use client'
import React from 'react'
import {Tabs, Tab} from "@heroui/react";
import { useRouter, usePathname } from 'next/navigation';
import style from './bottombar.module.css';
import Image from 'next/image';

export function BottomBar() {
    const router = useRouter();
    const pathname = usePathname();

    const handleSelectionChange = (key: React.Key) => {
        router.push(key as string);
    };

    const pathPatterns = {
        '/': (path: string) => path === '/',
        '/community': (path: string) => path.includes('/community'),
        '/chat': (path: string) => path.includes('/chat'),
        '/setting': (path: string) => path.includes('/setting')
    };

    const getActiveTab = () => {
        for (const [tabKey, matcher] of Object.entries(pathPatterns)) {
            if (matcher(pathname)) {
                return tabKey;
            }
        }
        return pathname;
    };

    return (
        <>
            <div className={`${style.BottomMenu}`}>
                <div className='w-[90%]'>
                    <Tabs 
                        selectedKey={getActiveTab()}
                        onSelectionChange={handleSelectionChange}
                        className='' 
                        fullWidth 
                        radius='full' 
                        color='primary' 
                        classNames={{
                            tabList:'bg-gray-200 shadow-inner',
                            cursor:'bg-white'
                        }}
                    >
                        <Tab key="/" className='' title={
                            <div className=''>
                                <Image src="/icon/map.png" alt="map" width={25} height={25} className=' object-contain' />
                            </div>
                        } />
                        <Tab key="/community" className='' title={
                            <div className=''>
                                <Image src="/icon/group.png" alt="group" width={25} height={25} className=' object-contain' />
                            </div>
                        } />
                        <Tab key="/chat" className='' title={
                            <div className=''>
                                <Image src="/icon/chat.png" alt="chat" width={25} height={25} className=' object-contain' />
                            </div>
                        } />
                        <Tab key="/setting" className='' title={
                            <div className=''>
                                <Image src="/icon/setting.png" alt="setting" width={25} height={25} className=' object-contain' />
                            </div>
                        } />
                    </Tabs>
                </div>
                <div className='px-2'><span className=' text-[12px] text-gray-500 text-center flex justify-center '>เงินหมด สุขภาพพัง ความสัมพันธ์พัง เหล้าทำได้ หมด ดังนั้นเราควรรักสุขภาพเราและดูและความปลอดภัยของตนเอง</span></div>
            </div>
        </>
    )
}