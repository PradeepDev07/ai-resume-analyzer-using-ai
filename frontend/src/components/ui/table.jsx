import React from 'react'
import { cn } from '../../lib/utils'

export function Table({ className, ...props }) {
  return <table className={cn('min-w-full bg-white text-sm', className)} {...props} />
}
export function TableHeader({ className, ...props }) {
  return <thead className={cn('bg-gray-50 text-gray-600', className)} {...props} />
}
export function TableBody({ className, ...props }) {
  return <tbody className={cn('', className)} {...props} />
}
export function TableRow({ className, ...props }) {
  return <tr className={cn('border-t', className)} {...props} />
}
export function TableHead({ className, ...props }) {
  return <th className={cn('text-left p-3 font-medium', className)} {...props} />
}
export function TableCell({ className, ...props }) {
  return <td className={cn('p-3', className)} {...props} />
}
