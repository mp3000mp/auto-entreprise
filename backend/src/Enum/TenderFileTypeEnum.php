<?php

declare(strict_types=1);

namespace App\Enum;

enum TenderFileTypeEnum: string
{
    case TENDER = 'tender';
    case OTHER = 'other';
}
