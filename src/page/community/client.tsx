'use client'

import React from 'react'
import { Input, Chip, Button } from '@heroui/react'
import { FaMagnifyingGlass } from "react-icons/fa6";
import { Posts } from '@/containers/Posts';
import { FaPlus } from 'react-icons/fa6';
import { useModal } from '@/components/modal/action/modal';
import { AddPosts } from '@/components/modal/ui/AddPosts';
import { Suspense } from 'react';
import { CircularProgress } from '@heroui/react';

export default function Page() {
    const AddPost = useModal()
    return (
        <div className='w-full h-screen relative'>
            <Suspense fallback={<CircularProgress aria-label="Loading..." />}>
                <AddPosts isOpen={AddPost.isOpen} onClose={AddPost.closeModal} />
            </Suspense>
            <div className=' fixed bottom-28 right-5 z-50'>
                <Button onPress={AddPost.openModal} isIconOnly color="success" variant='shadow' radius='full' className=' w-14 h-14'><FaPlus color='white' size={20} /></Button>
            </div>
            <div className=' p-4 h-screen pb-40 overflow-auto'>
                <div>
                    <Input
                        startContent={<FaMagnifyingGlass size={20} />}
                        radius='full'
                        variant='faded'
                        placeholder='ค้นหาคอนเทนที่คุณต้องการ'
                        className=' text-base'
                    />
                </div>
                <div className='py-4 flex gap-2 justify-center'>
                    <Chip onClick={() => console.log("Nano")} variant='flat' color='success'>โหมดกิจกรรม</Chip>
                    <Chip variant='flat' color='primary'>โหมดสร้างสรรค์</Chip>
                    <Chip variant='flat' color='danger'>โหมดระวังภัย</Chip>
                </div>
                <div className='w-full flex flex-col gap-4'>
                    <Posts />
                </div>
            </div>
        </div>
    )
}