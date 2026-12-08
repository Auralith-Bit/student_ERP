import React from 'react';
import { STUDENT_DATA as D } from '../../data/index.js';
import { Card, DataTable, StatGrid } from '../../components/ui/index.js';

export default function FeesPage(){
  return (
    <>
      <StatGrid items={[
        { label: 'Paid', value: `NPR ${D.feeDetails.paid.toLocaleString()}`, color: 'var(--ok)' },
        { label: 'Due', value: `NPR ${D.feeDetails.due.toLocaleString()}`, color: D.feeDetails.due ? 'var(--bad)' : 'var(--ok)' },
        { label: 'Last Paid', value: D.feeDetails.last },
        { label: 'Total History', value: D.feeDetails.history.length },
      ]} />
      <div className="grid-2">
        <Card title="Fee Structure">
          <DataTable columns={['Head', 'Amount (NPR)']} rows={[
            ['Tuition', D.feeDetails.tuition.toLocaleString()],
            ['Transport', D.feeDetails.transport.toLocaleString()],
            ['Exam', D.feeDetails.exam.toLocaleString()],
            ['Miscellaneous', D.feeDetails.misc.toLocaleString()],
          ]} width={360} />
        </Card>
        <Card title="Payment History">
          <DataTable columns={['Date', 'Amount', 'Mode']} rows={D.feeDetails.history.map(h => [h.date, `NPR ${h.amount.toLocaleString()}`, h.mode])} width={360} />
        </Card>
      </div>
    </>
  );
}
