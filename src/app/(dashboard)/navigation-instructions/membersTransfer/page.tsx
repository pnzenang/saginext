import Link from 'next/link'
import {
  ArrowDown,
  ArrowRight,
  ArrowRightLeft,
  Bell,
  CheckCircle2,
  ClipboardCheck,
  Inbox,
  Send,
  ShieldCheck,
  Users
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

// Mirrors the three ways a transfer can start in the app (see the member transfer actions in
// src/utils/actions.ts). Every path needs both delegates to agree and ends with admin approval.
const transferPaths = [
  {
    icon: Send,
    title: 'Send a member',
    who: 'Started by the group that currently has the member',
    steps: [
      'Current delegate sends the transfer request',
      'Receiving delegate approves the transfer',
      'SAGI admin completes the transfer'
    ]
  },
  {
    icon: Inbox,
    title: 'Request a member',
    who: 'Started by the group that will receive the member',
    steps: [
      'Receiving delegate sends a release request',
      'Current delegate approves the release',
      'SAGI admin completes the transfer'
    ]
  },
  {
    icon: ShieldCheck,
    title: 'Admin starts a transfer',
    who: 'Started by SAGI admin',
    steps: [
      'SAGI admin initiates the transfer',
      'Current delegate approves the release',
      'Receiving delegate approves the transfer',
      'SAGI admin completes the transfer'
    ]
  }
]

const currentGroupTasks = [
  'To send a member: open Member Transfer, use "Send a member to another association", search your members, select the member, choose the receiving association, and click Send transfer request.',
  'When another group requests one of your members, or SAGI admin starts a transfer, a number appears next to Member Transfer in the menu.',
  'Open the request and click Approve release, or click Reject release and give the reason.',
  'After you approve, the request moves to the next step automatically. You do not need to do anything else.'
]

const receivingGroupTasks = [
  'To request a member: open Member Transfer, use "Request a member from another association", search outside members, select the member, and click Send release request.',
  'When another group sends you a member, a number appears next to Member Transfer in the menu.',
  'Open the request and click Approve transfer, or click Reject transfer and give the reason.',
  'The member appears in your association after SAGI admin completes the transfer.'
]

const adminReviewItems = [
  'Start a transfer from Admin Member Transfers with Initiate transfer, when a group asks SAGI for help.',
  'A request reaches admin review only after both delegates have approved it.',
  'Click Complete transfer to finish it, or reject it with a reason.',
  'Completing the transfer moves the same member record to the receiving association. Nothing is deleted and the member’s history is kept.',
  'The matriculation number is updated automatically: only the association code changes (for example ASABOH000123 becomes ASACAA000123).',
  'The member’s contribution credits and registration records move to the receiving association with them.'
]

const transferRules = [
  'A member transfer does not require any fee.',
  'A member can have only one transfer request in progress at a time.',
  'Rejecting a request always requires a reason, so the other group knows what to fix.',
  'Only the delegate who started a request can cancel it, and only until SAGI admin completes it. SAGI admin cannot cancel a delegate’s request.',
  'Do not register the same member again in Add Member, and do not change the delegate recommendation to move a member between groups in this database.',
  'Exception: a member coming from a different SAGI database, such as SAGICAM or SAGINIGERIA, is added with Add Member using the matching transfer-from delegate recommendation.'
]

const MemberTransfer = () => {
  return (
    <section className='flex w-full max-w-full min-w-0 flex-col gap-6 px-3 py-4 sm:px-6 sm:py-6 lg:px-8'>
      <div className='bg-card rounded-lg border p-6 shadow-sm sm:p-8'>
        <Badge className='mb-4 w-fit' variant='secondary'>
          Member Transfer Instructions
        </Badge>
        <div className='grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center'>
          <div>
            <h1 className='text-foreground max-w-4xl text-3xl font-semibold tracking-normal sm:text-4xl'>
              How to transfer a member to another group
            </h1>
            <div className='text-muted-foreground mt-4 max-w-4xl space-y-3 text-base leading-7'>
              <p>
                A member transfer moves an existing member from one group to another. It can be started in three ways:
                the current group sends the member, the receiving group requests the member, or SAGI admin starts it.
              </p>
              <p>
                Whichever way it starts, both delegates must agree, and SAGI admin then completes the transfer. The same
                member record moves to the receiving group with a new matriculation number. The member is never
                registered twice.
              </p>
              <p>A member transfer is free. There is no payment or registration fee.</p>
            </div>
            <div className='mt-6 flex flex-col gap-3 sm:flex-row'>
              <Button asChild>
                <Link href='/member-transfer'>
                  Open Member Transfer
                  <ArrowRight className='size-4' />
                </Link>
              </Button>
              <Button asChild variant='outline'>
                <Link href='/admin-member-transfers'>Admin Review</Link>
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className='flex items-center gap-2'>
                <ShieldCheck className='text-primary size-5' />
                Main Rule
              </CardTitle>
              <CardDescription>Both delegates approve, then SAGI admin completes the transfer.</CardDescription>
            </CardHeader>
            <CardContent className='text-muted-foreground space-y-3 text-sm leading-6'>
              <p>
                Always use the Member Transfer page. Do not add the member again and do not change the delegate
                recommendation.
              </p>
              <p>
                Watch for the number next to Member Transfer in the menu: it means a request is waiting for your
                approval.
              </p>
              <p>
                Members coming from a different SAGI database, such as SAGICAM or SAGINIGERIA, are the only exception:
                add them with Add Member and the matching transfer-from delegate recommendation.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className='grid gap-4 lg:grid-cols-3'>
        {transferPaths.map(path => {
          const Icon = path.icon

          return (
            <Card key={path.title}>
              <CardHeader>
                <div className='bg-primary/10 text-primary mb-3 flex size-11 items-center justify-center rounded-md'>
                  <Icon className='size-5' />
                </div>
                <CardTitle className='text-lg'>{path.title}</CardTitle>
                <CardDescription>{path.who}</CardDescription>
              </CardHeader>
              <CardContent>
                <ol className='grid gap-1'>
                  {path.steps.map((step, index) => (
                    <li key={step} className='grid justify-items-start gap-1'>
                      <div className='flex items-start gap-3 text-sm leading-6'>
                        <span className='bg-primary text-primary-foreground flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold'>
                          {index + 1}
                        </span>
                        <span className='text-foreground'>{step}</span>
                      </div>
                      {index < path.steps.length - 1 ? (
                        <ArrowDown className='text-muted-foreground ml-1 size-4' aria-hidden='true' />
                      ) : null}
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className='grid gap-4 lg:grid-cols-2'>
        <Card>
          <CardHeader>
            <CardTitle className='flex items-center gap-2'>
              <ArrowRightLeft className='text-primary size-5' />
              Group Currently Holding the Member
            </CardTitle>
            <CardDescription>Send a member, or approve the release of one of your members.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className='grid gap-3'>
              {currentGroupTasks.map(item => (
                <li className='text-muted-foreground flex gap-3 text-sm leading-6' key={item}>
                  <CheckCircle2 className='text-primary mt-0.5 size-5 shrink-0' />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className='flex items-center gap-2'>
              <Users className='text-primary size-5' />
              Group Receiving the Member
            </CardTitle>
            <CardDescription>Request a member, or approve a member being sent to you.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className='grid gap-3'>
              {receivingGroupTasks.map(item => (
                <li className='text-muted-foreground flex gap-3 text-sm leading-6' key={item}>
                  <CheckCircle2 className='text-primary mt-0.5 size-5 shrink-0' />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className='flex items-center gap-2'>
            <Bell className='text-primary size-5' />
            Transfer Rules
          </CardTitle>
          <CardDescription>What every delegate should know before starting a transfer.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className='grid gap-3 sm:grid-cols-2'>
            {transferRules.map(item => (
              <li className='text-muted-foreground flex gap-3 text-sm leading-6' key={item}>
                <CheckCircle2 className='text-primary mt-0.5 size-5 shrink-0' />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className='flex items-center gap-2'>
            <ClipboardCheck className='text-primary size-5' />
            What the Admin Does
          </CardTitle>
          <CardDescription>SAGI admin can start a transfer and always gives the final approval.</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className='grid gap-3 sm:grid-cols-2'>
            {adminReviewItems.map(item => (
              <li className='text-muted-foreground flex gap-3 text-sm leading-6' key={item}>
                <CheckCircle2 className='text-primary mt-0.5 size-5 shrink-0' />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </section>
  )
}

export default MemberTransfer
