<?php

declare(strict_types=1);

namespace App\Enum;

enum MeanOfPaymentEnum: string
{
    case CHECK = 'check';
    case TRANSFER = 'transfer';
}
