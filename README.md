# Redmine Backup

Back up your Redmine database, application, attachments and custom configuration, upload backups to your chosen storage, and manage schedules and retention from Redmine.

## Installation

Use a staging installation first. You need Redmine 7.x backed by PostgreSQL, compatible `pg_dump` and `pg_restore` tools, and a private backup directory writable by the Redmine account. Linux, Windows and macOS are supported.

1. From your Redmine application directory, install the plugin into the required folder:

   ```sh
   git clone https://github.com/KrishnaST/redmine-backup-plugin.git plugins/redmine_backup_plugin
   ```

2. Run this command from the same Redmine directory as the Redmine service account. Review dependency changes before restarting:

   ```sh
   bundle install
   ```

3. Restart Redmine using your normal hosting procedure. No plugin database migration or separate backup service is required.
4. Sign in as an administrator and open **Administration → Backups**.
5. Follow the setup steps below before enabling the schedule. For upgrades, platform requirements and troubleshooting, see the [installation guide](documentation/INSTALLATION.md).

## Usage

### Configure backups

1. Choose a private **Local directory**. The default is a `redmine-backups` subdirectory of Redmine's attachment storage. If PostgreSQL tools are not on PATH, enter their **PostgreSQL bin directory**. Database credentials are taken from Redmine's existing configuration.
2. Choose **Packaging**: **Single TAR.GZ (recommended)**, **One backup folder**, or **ZIP of backup folder**. Add any required external configuration or state directories under **Additional Redmine paths**. Gateway files are excluded.
3. Configure a primary destination: **Google Drive**, **OneDrive Personal**, **OneDrive for Business**, **SharePoint**, **SFTP**, or **S3-compatible storage**. Enter the displayed connection fields. For cloud sign-in, use **Save settings and connect storage account**; see the [authentication guide](documentation/AUTHENTICATION.md) for provider setup.
4. Optionally enable a secondary destination. Choose **Redundant** to require verified uploads to both destinations, or **Failover** to use the secondary when the primary upload fails.
5. Set local and remote retention counts. These count successful backup dates; a destination can override the default remote count.
6. Select existing Redmine users or groups to receive alerts through Redmine's configured email delivery. Save settings.

Backups contain private configuration and credentials and have no added archive encryption. Keep local and remote storage private.

### Run and schedule backups

1. Select **Check setup** and review the results and worker heartbeat.
2. Select **Test notification** to check email delivery to the selected recipients.
3. Select **Back up now**. In **Backup history**, wait for **Upload successful** and confirm the required destinations show **Verified**. A completed capture alone does not confirm a successful upload.
4. Test recovery using the [recovery guide](documentation/RECOVERY.md).
5. Set the daily time and timezone, select **Enable schedule**, and save settings. Each scheduled run takes a full database and file backup. Keep Redmine running; after downtime, a missed backup triggers a fresh backup when Redmine returns.

### Monitor and manage backups

- Review the latest capture/upload result, destination status, setup checks and notification delivery on **Administration → Backups**. Enable **Show status on homepage** for an administrator-only summary.
- If the latest run has a failed upload, select **Retry backup** to take and upload a fresh full backup using the current settings.
- Use **Delete backup from storage** or **Delete older backups from storage** to remove eligible remote and local copies. The latest successful recovery points remain protected; confirm the deletion carefully.
- Use the history-clearing controls to clear completed backup, audit or notification history. Clearing history does not delete backup files.

For detailed settings, recovery procedures and technical information, see the [documentation index](documentation/README.md) or [hosted guide](https://krishnast.github.io/redmine-backup-plugin/).
