<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('markets', function (Blueprint $table) {
            $table->string('status', 20)->default('open')->after('end_date');
            $table->unsignedInteger('yes_pool')->default(0)->after('status');
            $table->unsignedInteger('no_pool')->default(0)->after('yes_pool');
            $table->string('resolved_outcome', 10)->nullable()->after('no_pool');
            $table->timestamp('resolved_at')->nullable()->after('resolved_outcome');

            $table->index('category');
            $table->index('status');
            $table->index('end_date');
        });

        Schema::table('markets', function (Blueprint $table) {
            if (Schema::hasColumn('markets', 'yes_percentage')) {
                $table->dropColumn('yes_percentage');
            }
            if (Schema::hasColumn('markets', 'volume')) {
                $table->dropColumn('volume');
            }
        });
    }

    public function down(): void
    {
        Schema::table('markets', function (Blueprint $table) {
            $table->decimal('yes_percentage', 5, 1)->default(50);
            $table->unsignedInteger('volume')->default(0);
        });

        Schema::table('markets', function (Blueprint $table) {
            $table->dropIndex(['category']);
            $table->dropIndex(['status']);
            $table->dropIndex(['end_date']);
            $table->dropColumn([
                'status',
                'yes_pool',
                'no_pool',
                'resolved_outcome',
                'resolved_at',
            ]);
        });
    }
};
