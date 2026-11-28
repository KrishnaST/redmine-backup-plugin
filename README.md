# Redmine Backup

Back up your Redmine database, files, attachments and custom configuration to local and cloud storage.

## Install

You need **Redmine 7.x with PostgreSQL**, PostgreSQL client tools (`pg_dump` and `pg_restore`), and a private writable backup directory. Linux, Windows and macOS are supported.

1. Open a terminal in your Redmine application directory and run:

   ```sh
   git clone https://github.com/KrishnaST/redmine-backup-plugin.git plugins/redmine_backup_plugin
   bundle install
   ```

2. Restart Redmine. No plugin database migration or separate backup service is needed.
3. Sign in as an administrator and open **Administration → Backups**.

Run installation commands as the Redmine account and review dependency changes before restarting. See the [installation guide](documentation/INSTALLATION.md) for upgrades and platform requirements.

## Configure

The screenshots below show the configuration page with saved values and recipient names removed.

### 1. Choose your schedule and local storage

- Choose a private **Local directory**, or keep the default.
- Enter the **PostgreSQL bin directory** if the tools are not on PATH. Database credentials come from Redmine automatically.
- Choose **Single TAR.GZ (recommended)** for one archive per backup.
- Set the time, timezone and number of successful backup dates to retain. Leave scheduling disabled until your first backup succeeds.
- Add external configuration folders under **Additional Redmine paths** if needed. Gateway files are excluded.

![Schedule and local storage settings](documentation/images/schedule-local-storage.png)

### 2. Connect storage

Choose **Google Drive**, **OneDrive**, **SharePoint**, **SFTP** or **S3-compatible storage**, then complete the fields shown for that provider.

For cloud sign-in, select **Save settings and connect storage account**. Follow the [provider authentication guide](documentation/AUTHENTICATION.md) to create the required credentials and permissions.

![Primary storage destination settings](documentation/images/primary-destination.png)

A secondary destination is optional: **Redundant** uploads to both destinations; **Failover** uses the secondary if the primary fails.

### 3. Choose notification recipients

Select existing Redmine users or groups for backup/upload alerts. Email uses your existing Redmine email configuration. Select **Save settings**.

![Notification recipient settings](documentation/images/notifications.png)

## Use

1. Select **Check setup** and review the results and worker heartbeat.
2. Select **Test notification** to verify alerts.
3. Select **Back up now**. Wait for **Upload successful** and **Verified** destination status in backup history.
4. Test a restore using the [recovery guide](documentation/RECOVERY.md).
5. Enable the schedule and save. Each daily run creates a full backup; keep Redmine running. Missed backups are taken when Redmine returns.

Use **Retry backup** after a failed latest upload to create and upload a fresh backup. Storage deletion removes eligible local and remote copies while protecting the latest successful recovery points. Clearing history does not delete backup files.

**Keep backups private:** they contain configuration and credentials and have no added archive encryption.

[Detailed documentation](documentation/README.md) · [Online guide](https://krishnast.github.io/redmine-backup-plugin/)
