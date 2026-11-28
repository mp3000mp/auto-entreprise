<?php

declare(strict_types=1);

namespace App\Enum;

enum OpportunityFileTypeEnum: string
{
    case INVOICE = 'invoice';
    case ORDER = 'order';
    case OTHER = 'other';
}
